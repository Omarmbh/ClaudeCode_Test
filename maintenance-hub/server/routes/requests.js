import express from 'express';
import db from '../db/database.js';
import { requireAuth, requireRole } from '../middleware/auth.js';
import { generateRequestNumber, getRequiredApprover } from '../utils/requestNumber.js';
import { calculateSlaStatus } from '../utils/sla.js';

const router = express.Router();

// Helper to log audit entry
function logAudit(requestId, userId, userRole, userName, action, details, slaStatus = 'within_target') {
  db.prepare(`
    INSERT INTO audit_logs (request_id, user_id, user_role, user_name, action, details, sla_status, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, datetime('now'))
  `).run(requestId, userId, userRole, userName, action, details, slaStatus);
}

// GET /api/requests - Get all requests (role-based filtering)
router.get('/', requireAuth, (req, res) => {
  try {
    const { status, priority, category } = req.query;
    const user = req.user;

    let query = `
      SELECT r.*,
             u.name as tenant_name,
             u.unit as tenant_unit,
             p.name as property_name,
             v.name as amc_vendor_name
      FROM requests r
      LEFT JOIN users u ON r.tenant_id = u.id
      LEFT JOIN properties p ON r.property_id = p.id
      LEFT JOIN vendors v ON r.amc_vendor_id = v.id
      WHERE 1=1
    `;
    const params = [];

    // Role-based filtering: tenants only see their own requests
    if (user.role === 'tenant') {
      query += ' AND r.tenant_id = ?';
      params.push(user.id);
    }

    // Optional filters
    if (status) {
      query += ' AND r.status = ?';
      params.push(status);
    }
    if (priority) {
      query += ' AND r.priority = ?';
      params.push(priority);
    }
    if (category) {
      query += ' AND r.category = ?';
      params.push(category);
    }

    query += ' ORDER BY r.created_at DESC';

    const requests = db.prepare(query).all(...params);

    // Calculate SLA status for each request
    const requestsWithSla = requests.map(r => ({
      ...r,
      sla_status: calculateSlaStatus(r.priority, r.created_at)
    }));

    res.json({ requests: requestsWithSla });
  } catch (error) {
    console.error('Get requests error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/requests/:id - Get single request with quotes and audit logs
router.get('/:id', requireAuth, (req, res) => {
  try {
    const { id } = req.params;
    const user = req.user;

    const request = db.prepare(`
      SELECT r.*,
             u.name as tenant_name,
             u.unit as tenant_unit,
             u.email as tenant_email,
             u.phone as tenant_phone,
             p.name as property_name,
             p.address as property_address,
             v.name as amc_vendor_name
      FROM requests r
      LEFT JOIN users u ON r.tenant_id = u.id
      LEFT JOIN properties p ON r.property_id = p.id
      LEFT JOIN vendors v ON r.amc_vendor_id = v.id
      WHERE r.id = ?
    `).get(id);

    if (!request) {
      return res.status(404).json({ error: 'Request not found' });
    }

    // Check permission: tenants can only view their own requests
    if (user.role === 'tenant' && request.tenant_id !== user.id) {
      return res.status(403).json({ error: 'Access denied' });
    }

    // Get quotes
    const quotes = db.prepare(`
      SELECT q.*, v.name as vendor_display_name
      FROM quotes q
      LEFT JOIN vendors v ON q.vendor_id = v.id
      WHERE q.request_id = ?
      ORDER BY q.submitted_at DESC
    `).all(id);

    // Get audit logs
    const auditLogs = db.prepare(`
      SELECT * FROM audit_logs
      WHERE request_id = ?
      ORDER BY created_at ASC
    `).all(id);

    // Get four doc pack if exists
    const fourDocPack = db.prepare(`
      SELECT * FROM four_doc_packs WHERE request_id = ?
    `).get(id);

    // Calculate SLA status
    const slaStatus = calculateSlaStatus(request.priority, request.created_at);

    res.json({
      request: {
        ...request,
        sla_status: slaStatus,
        quotes,
        audit_logs: auditLogs,
        four_doc_pack: fourDocPack
      }
    });
  } catch (error) {
    console.error('Get request error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/requests - Create new request (tenants only)
router.post('/', requireRole(['tenant']), (req, res) => {
  try {
    const { title, description, category, priority } = req.body;
    const user = req.user;

    if (!title || !category || !priority) {
      return res.status(400).json({ error: 'Title, category, and priority are required' });
    }

    const validCategories = ['HVAC', 'Plumbing', 'Electrical', 'Elevator', 'General', 'Security', 'Fire Safety'];
    const validPriorities = ['critical', 'high', 'medium', 'low', 'scheduled'];

    if (!validCategories.includes(category)) {
      return res.status(400).json({ error: 'Invalid category' });
    }
    if (!validPriorities.includes(priority)) {
      return res.status(400).json({ error: 'Invalid priority' });
    }

    const requestNumber = generateRequestNumber();
    const now = new Date().toISOString();

    const result = db.prepare(`
      INSERT INTO requests (request_number, title, description, category, priority, status, tenant_id, property_id, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, 'new', ?, ?, ?, ?)
    `).run(requestNumber, title, description || '', category, priority, user.id, user.property_id, now, now);

    const requestId = result.lastInsertRowid;

    // Log creation
    const slaStatus = calculateSlaStatus(priority, now);
    logAudit(requestId, user.id, user.role, user.name, 'Request Created', 'New maintenance request submitted', slaStatus);

    const newRequest = db.prepare('SELECT * FROM requests WHERE id = ?').get(requestId);

    res.status(201).json({
      message: 'Request created successfully',
      request: newRequest
    });
  } catch (error) {
    console.error('Create request error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// PATCH /api/requests/:id - Update request
router.patch('/:id', requireAuth, (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    const user = req.user;

    const request = db.prepare('SELECT * FROM requests WHERE id = ?').get(id);
    if (!request) {
      return res.status(404).json({ error: 'Request not found' });
    }

    const allowedFields = ['title', 'description', 'priority', 'status'];
    const updateFields = [];
    const updateValues = [];

    for (const [key, value] of Object.entries(updates)) {
      if (allowedFields.includes(key)) {
        updateFields.push(`${key} = ?`);
        updateValues.push(value);
      }
    }

    if (updateFields.length === 0) {
      return res.status(400).json({ error: 'No valid fields to update' });
    }

    updateFields.push('updated_at = ?');
    updateValues.push(new Date().toISOString());
    updateValues.push(id);

    db.prepare(`UPDATE requests SET ${updateFields.join(', ')} WHERE id = ?`).run(...updateValues);

    // Log status change if applicable
    if (updates.status && updates.status !== request.status) {
      logAudit(id, user.id, user.role, user.name, 'Status Changed', `Status changed from ${request.status} to ${updates.status}`);
    }

    const updatedRequest = db.prepare('SELECT * FROM requests WHERE id = ?').get(id);
    res.json({ request: updatedRequest });
  } catch (error) {
    console.error('Update request error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/requests/:id/acknowledge - Acknowledge request (maintenance only)
router.post('/:id/acknowledge', requireRole(['maintenance']), (req, res) => {
  try {
    const { id } = req.params;
    const user = req.user;

    const request = db.prepare('SELECT * FROM requests WHERE id = ?').get(id);
    if (!request) {
      return res.status(404).json({ error: 'Request not found' });
    }

    if (request.status !== 'new') {
      return res.status(400).json({ error: 'Request has already been acknowledged' });
    }

    const now = new Date().toISOString();
    const slaStatus = calculateSlaStatus(request.priority, request.created_at, now);

    db.prepare(`
      UPDATE requests SET status = 'acknowledged', acknowledged_at = ?, updated_at = ?
      WHERE id = ?
    `).run(now, now, id);

    logAudit(id, user.id, user.role, user.name, 'Request Acknowledged', 'Request reviewed and acknowledged by maintenance team', slaStatus);

    const updatedRequest = db.prepare('SELECT * FROM requests WHERE id = ?').get(id);
    res.json({
      message: 'Request acknowledged',
      request: updatedRequest
    });
  } catch (error) {
    console.error('Acknowledge request error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/requests/:id/check-amc - Check AMC coverage
router.post('/:id/check-amc', requireRole(['maintenance']), (req, res) => {
  try {
    const { id } = req.params;
    const user = req.user;

    const request = db.prepare(`
      SELECT r.*, p.name as property_name
      FROM requests r
      LEFT JOIN properties p ON r.property_id = p.id
      WHERE r.id = ?
    `).get(id);

    if (!request) {
      return res.status(404).json({ error: 'Request not found' });
    }

    // Check for active AMC vendor for this category
    const amcVendor = db.prepare(`
      SELECT * FROM vendors
      WHERE category = ? AND is_amc = 1 AND active = 1
      LIMIT 1
    `).get(request.category);

    const now = new Date().toISOString();

    if (amcVendor) {
      // AMC covered - route directly to vendor
      db.prepare(`
        UPDATE requests
        SET amc_covered = 1, amc_vendor_id = ?, status = 'in_progress', updated_at = ?
        WHERE id = ?
      `).run(amcVendor.id, now, id);

      logAudit(id, user.id, user.role, user.name, 'AMC Identified', `Covered under ${amcVendor.name} AMC contract ${amcVendor.amc_contract_id}`, 'na');

      const updatedRequest = db.prepare('SELECT * FROM requests WHERE id = ?').get(id);
      res.json({
        message: 'AMC coverage identified',
        amc_covered: true,
        vendor: amcVendor,
        request: updatedRequest
      });
    } else {
      // Not AMC covered - need quotes
      db.prepare(`
        UPDATE requests SET status = 'pending_quotes', updated_at = ?
        WHERE id = ?
      `).run(now, id);

      logAudit(id, user.id, user.role, user.name, 'Quotes Requested', 'No AMC coverage - initiated quote collection from vendors');

      const updatedRequest = db.prepare('SELECT * FROM requests WHERE id = ?').get(id);
      res.json({
        message: 'No AMC coverage - quotes required',
        amc_covered: false,
        request: updatedRequest
      });
    }
  } catch (error) {
    console.error('Check AMC error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/requests/:id/start-work - Mark work as started
router.post('/:id/start-work', requireAuth, (req, res) => {
  try {
    const { id } = req.params;
    const user = req.user;

    const request = db.prepare('SELECT * FROM requests WHERE id = ?').get(id);
    if (!request) {
      return res.status(404).json({ error: 'Request not found' });
    }

    const now = new Date().toISOString();

    db.prepare(`
      UPDATE requests SET status = 'in_progress', updated_at = ?
      WHERE id = ?
    `).run(now, id);

    logAudit(id, user.id, user.role, user.name, 'Work Started', 'Vendor has commenced work');

    const updatedRequest = db.prepare('SELECT * FROM requests WHERE id = ?').get(id);
    res.json({
      message: 'Work started',
      request: updatedRequest
    });
  } catch (error) {
    console.error('Start work error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/requests/:id/complete-work - Mark work as complete (pending verification)
router.post('/:id/complete-work', requireAuth, (req, res) => {
  try {
    const { id } = req.params;
    const user = req.user;

    const request = db.prepare('SELECT * FROM requests WHERE id = ?').get(id);
    if (!request) {
      return res.status(404).json({ error: 'Request not found' });
    }

    const now = new Date().toISOString();

    db.prepare(`
      UPDATE requests SET status = 'pending_verification', updated_at = ?
      WHERE id = ?
    `).run(now, id);

    logAudit(id, user.id, user.role, user.name, 'Work Completed', 'Vendor has marked work as complete - pending verification');

    const updatedRequest = db.prepare('SELECT * FROM requests WHERE id = ?').get(id);
    res.json({
      message: 'Work completed - pending verification',
      request: updatedRequest
    });
  } catch (error) {
    console.error('Complete work error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/requests/:id/verify - Verify completed work (maintenance only)
router.post('/:id/verify', requireRole(['maintenance']), (req, res) => {
  try {
    const { id } = req.params;
    const user = req.user;

    const request = db.prepare('SELECT * FROM requests WHERE id = ?').get(id);
    if (!request) {
      return res.status(404).json({ error: 'Request not found' });
    }

    if (request.status !== 'pending_verification' && request.status !== 'in_progress') {
      return res.status(400).json({ error: 'Request is not ready for verification' });
    }

    const now = new Date().toISOString();

    db.prepare(`
      UPDATE requests SET status = 'completed', completed_at = ?, updated_at = ?
      WHERE id = ?
    `).run(now, now, id);

    // Create four doc pack record
    db.prepare(`
      INSERT INTO four_doc_packs (request_id, created_at)
      VALUES (?, ?)
    `).run(id, now);

    logAudit(id, user.id, user.role, user.name, 'Work Verified', 'Physical inspection completed - work verified by Head Engineer');

    const updatedRequest = db.prepare('SELECT * FROM requests WHERE id = ?').get(id);
    res.json({
      message: 'Work verified successfully',
      request: updatedRequest
    });
  } catch (error) {
    console.error('Verify work error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/requests/:id/process-payment - Process payment (accounts only)
router.post('/:id/process-payment', requireRole(['accounts']), (req, res) => {
  try {
    const { id } = req.params;
    const { invoice_received, receipt_received, far_required, far_received, payment_copy_received } = req.body;
    const user = req.user;

    const request = db.prepare('SELECT * FROM requests WHERE id = ?').get(id);
    if (!request) {
      return res.status(404).json({ error: 'Request not found' });
    }

    const fourDocPack = db.prepare('SELECT * FROM four_doc_packs WHERE request_id = ?').get(id);
    if (!fourDocPack) {
      return res.status(400).json({ error: 'Four doc pack not found - work must be verified first' });
    }

    const now = new Date().toISOString();

    // Update four doc pack
    const inv = invoice_received !== undefined ? invoice_received : fourDocPack.invoice_received;
    const rec = receipt_received !== undefined ? receipt_received : fourDocPack.receipt_received;
    const farReq = far_required !== undefined ? far_required : fourDocPack.far_required;
    const farRec = far_received !== undefined ? far_received : fourDocPack.far_received;
    const pay = payment_copy_received !== undefined ? payment_copy_received : fourDocPack.payment_copy_received;

    // Check if complete (FAR only required if far_required is true)
    const isComplete = inv && rec && (!farReq || farRec) && pay;

    db.prepare(`
      UPDATE four_doc_packs
      SET invoice_received = ?, receipt_received = ?, far_required = ?, far_received = ?,
          payment_copy_received = ?, complete = ?, submitted_to_accounts_at = ?
      WHERE request_id = ?
    `).run(inv, rec, farReq, farRec, pay, isComplete ? 1 : 0, now, id);

    if (isComplete) {
      // Close the request
      db.prepare(`
        UPDATE requests SET status = 'closed', closed_at = ?, updated_at = ?
        WHERE id = ?
      `).run(now, now, id);

      logAudit(id, user.id, user.role, user.name, 'Payment Processed', '4-Doc Pack complete - payment released');
    } else {
      logAudit(id, user.id, user.role, user.name, 'Documents Updated', 'Four document pack updated');
    }

    const updatedRequest = db.prepare('SELECT * FROM requests WHERE id = ?').get(id);
    const updatedDocPack = db.prepare('SELECT * FROM four_doc_packs WHERE request_id = ?').get(id);

    res.json({
      message: isComplete ? 'Payment processed - request closed' : 'Documents updated',
      request: updatedRequest,
      four_doc_pack: updatedDocPack
    });
  } catch (error) {
    console.error('Process payment error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/requests/:id/audit - Get audit trail
router.get('/:id/audit', requireAuth, (req, res) => {
  try {
    const { id } = req.params;

    const auditLogs = db.prepare(`
      SELECT * FROM audit_logs
      WHERE request_id = ?
      ORDER BY created_at ASC
    `).all(id);

    res.json({ audit_logs: auditLogs });
  } catch (error) {
    console.error('Get audit error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/requests/stats/dashboard - Get dashboard statistics
router.get('/stats/dashboard', requireAuth, (req, res) => {
  try {
    const user = req.user;

    let whereClause = '';
    const params = [];

    if (user.role === 'tenant') {
      whereClause = 'WHERE tenant_id = ?';
      params.push(user.id);
    }

    const stats = {};

    // Open requests (not closed or rejected)
    stats.open = db.prepare(`
      SELECT COUNT(*) as count FROM requests
      ${whereClause ? whereClause + ' AND' : 'WHERE'} status NOT IN ('closed', 'rejected')
    `).get(...params).count;

    // Critical priority
    stats.critical = db.prepare(`
      SELECT COUNT(*) as count FROM requests
      ${whereClause ? whereClause + ' AND' : 'WHERE'} priority = 'critical' AND status NOT IN ('closed', 'rejected')
    `).get(...params).count;

    // Pending approvals
    stats.pending_approval = db.prepare(`
      SELECT COUNT(*) as count FROM requests
      ${whereClause ? whereClause + ' AND' : 'WHERE'} status = 'pending_approval'
    `).get(...params).count;

    // Pending quotes
    stats.pending_quotes = db.prepare(`
      SELECT COUNT(*) as count FROM requests
      ${whereClause ? whereClause + ' AND' : 'WHERE'} status = 'pending_quotes'
    `).get(...params).count;

    // Completed this month
    const firstOfMonth = new Date();
    firstOfMonth.setDate(1);
    firstOfMonth.setHours(0, 0, 0, 0);

    stats.completed_this_month = db.prepare(`
      SELECT COUNT(*) as count FROM requests
      ${whereClause ? whereClause + ' AND' : 'WHERE'} status IN ('completed', 'closed') AND completed_at >= ?
    `).get(...params, firstOfMonth.toISOString()).count;

    // SLA compliance (within_target or na / total)
    const allRequests = db.prepare(`
      SELECT priority, created_at FROM requests
      ${whereClause ? whereClause + ' AND' : 'WHERE'} status NOT IN ('closed', 'rejected')
    `).all(...params);

    let withinSla = 0;
    let totalWithSla = 0;

    allRequests.forEach(r => {
      if (r.priority !== 'scheduled') {
        totalWithSla++;
        const slaStatus = calculateSlaStatus(r.priority, r.created_at);
        if (slaStatus === 'within_target') {
          withinSla++;
        }
      }
    });

    stats.sla_compliance = totalWithSla > 0 ? Math.round((withinSla / totalWithSla) * 100) : 100;

    res.json({ stats });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
