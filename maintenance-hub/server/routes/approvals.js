import express from 'express';
import db from '../db/database.js';
import { requireRole } from '../middleware/auth.js';
import { calculateSlaStatus } from '../utils/sla.js';

const router = express.Router();

// Helper to log audit entry
function logAudit(requestId, userId, userRole, userName, action, details, slaStatus = 'within_target') {
  db.prepare(`
    INSERT INTO audit_logs (request_id, user_id, user_role, user_name, action, details, sla_status, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, datetime('now'))
  `).run(requestId, userId, userRole, userName, action, details, slaStatus);
}

// POST /api/requests/:id/approve - Approve a request (management only)
router.post('/:id/approve', requireRole(['management']), (req, res) => {
  try {
    const { id } = req.params;
    const { comments } = req.body;
    const user = req.user;

    const request = db.prepare('SELECT * FROM requests WHERE id = ?').get(id);
    if (!request) {
      return res.status(404).json({ error: 'Request not found' });
    }

    if (request.status !== 'pending_approval') {
      return res.status(400).json({ error: 'Request is not pending approval' });
    }

    const now = new Date().toISOString();
    const slaStatus = calculateSlaStatus(request.priority, request.created_at, now);

    // Record approval
    db.prepare(`
      INSERT INTO approvals (request_id, approver_id, decision, amount, comments, created_at)
      VALUES (?, ?, 'approved', ?, ?, ?)
    `).run(id, user.id, request.estimated_cost, comments || null, now);

    // Update request status
    db.prepare(`
      UPDATE requests SET status = 'approved', approved_at = ?, updated_at = ?
      WHERE id = ?
    `).run(now, now, id);

    // Get approver title for audit log
    const approverTitle = user.title || user.role;
    logAudit(id, user.id, user.role, user.name, 'Approved', `${approverTitle} approval granted${comments ? `: ${comments}` : ''}`, slaStatus);

    const updatedRequest = db.prepare('SELECT * FROM requests WHERE id = ?').get(id);

    res.json({
      message: 'Request approved successfully',
      request: updatedRequest
    });
  } catch (error) {
    console.error('Approve request error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/requests/:id/reject - Reject a request (management only)
router.post('/:id/reject', requireRole(['management']), (req, res) => {
  try {
    const { id } = req.params;
    const { comments } = req.body;
    const user = req.user;

    if (!comments) {
      return res.status(400).json({ error: 'Comments are required when rejecting a request' });
    }

    const request = db.prepare('SELECT * FROM requests WHERE id = ?').get(id);
    if (!request) {
      return res.status(404).json({ error: 'Request not found' });
    }

    if (request.status !== 'pending_approval') {
      return res.status(400).json({ error: 'Request is not pending approval' });
    }

    const now = new Date().toISOString();
    const slaStatus = calculateSlaStatus(request.priority, request.created_at, now);

    // Record rejection
    db.prepare(`
      INSERT INTO approvals (request_id, approver_id, decision, amount, comments, created_at)
      VALUES (?, ?, 'rejected', ?, ?, ?)
    `).run(id, user.id, request.estimated_cost, comments, now);

    // Update request status
    db.prepare(`
      UPDATE requests SET status = 'rejected', updated_at = ?
      WHERE id = ?
    `).run(now, id);

    const approverTitle = user.title || user.role;
    logAudit(id, user.id, user.role, user.name, 'Rejected', `${approverTitle} rejection: ${comments}`, slaStatus);

    const updatedRequest = db.prepare('SELECT * FROM requests WHERE id = ?').get(id);

    res.json({
      message: 'Request rejected',
      request: updatedRequest
    });
  } catch (error) {
    console.error('Reject request error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/requests/:id/request-discount - Request discount from vendor (management only)
router.post('/:id/request-discount', requireRole(['management']), (req, res) => {
  try {
    const { id } = req.params;
    const { comments, requested_amount } = req.body;
    const user = req.user;

    const request = db.prepare(`
      SELECT r.*, q.vendor_name, q.amount as quote_amount
      FROM requests r
      LEFT JOIN quotes q ON r.selected_quote_id = q.id
      WHERE r.id = ?
    `).get(id);

    if (!request) {
      return res.status(404).json({ error: 'Request not found' });
    }

    if (request.status !== 'pending_approval') {
      return res.status(400).json({ error: 'Request is not pending approval' });
    }

    const now = new Date().toISOString();

    // Record discount request
    db.prepare(`
      INSERT INTO approvals (request_id, approver_id, decision, amount, comments, created_at)
      VALUES (?, ?, 'discount_requested', ?, ?, ?)
    `).run(id, user.id, requested_amount || request.estimated_cost, comments || 'Discount requested', now);

    const approverTitle = user.title || user.role;
    const discountDetails = requested_amount
      ? `Requested reduction from AED ${request.quote_amount.toLocaleString()} to AED ${requested_amount.toLocaleString()}`
      : 'Discount requested from vendor';

    logAudit(id, user.id, user.role, user.name, 'Discount Requested', `${approverTitle}: ${discountDetails}${comments ? ` - ${comments}` : ''}`);

    res.json({
      message: 'Discount request logged',
      note: 'In production, this would notify the vendor for revised quote'
    });
  } catch (error) {
    console.error('Request discount error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/approvals/pending - Get all pending approvals for current user
router.get('/pending', requireRole(['management']), (req, res) => {
  try {
    const user = req.user;

    // Get pending approval requests
    const requests = db.prepare(`
      SELECT r.*,
             u.name as tenant_name,
             u.unit as tenant_unit,
             p.name as property_name,
             q.vendor_name as selected_vendor,
             q.amount as selected_amount,
             q.warranty as selected_warranty,
             q.delivery_days as selected_delivery
      FROM requests r
      LEFT JOIN users u ON r.tenant_id = u.id
      LEFT JOIN properties p ON r.property_id = p.id
      LEFT JOIN quotes q ON r.selected_quote_id = q.id
      WHERE r.status = 'pending_approval'
      ORDER BY r.created_at ASC
    `).all();

    // Filter based on user's approval authority
    // FM can approve up to 5000, GM up to 25000, Chairman all
    let filteredRequests = requests;

    if (user.title === 'Financial Manager') {
      filteredRequests = requests.filter(r => r.estimated_cost > 500 && r.estimated_cost <= 5000);
    } else if (user.title === 'General Manager') {
      filteredRequests = requests.filter(r => r.estimated_cost > 5000 && r.estimated_cost <= 25000);
    } else if (user.title === 'Chairman') {
      filteredRequests = requests.filter(r => r.estimated_cost > 25000);
    }

    res.json({ requests: filteredRequests });
  } catch (error) {
    console.error('Get pending approvals error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/approvals/history - Get approval history
router.get('/history', requireRole(['management', 'accounts']), (req, res) => {
  try {
    const approvals = db.prepare(`
      SELECT a.*,
             r.request_number,
             r.title as request_title,
             u.name as approver_name,
             u.title as approver_title
      FROM approvals a
      LEFT JOIN requests r ON a.request_id = r.id
      LEFT JOIN users u ON a.approver_id = u.id
      ORDER BY a.created_at DESC
      LIMIT 50
    `).all();

    res.json({ approvals });
  } catch (error) {
    console.error('Get approval history error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
