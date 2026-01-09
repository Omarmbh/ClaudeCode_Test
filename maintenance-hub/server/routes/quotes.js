import express from 'express';
import db from '../db/database.js';
import { requireAuth, requireRole } from '../middleware/auth.js';
import { getRequiredApprover } from '../utils/requestNumber.js';
import { calculateSlaStatus } from '../utils/sla.js';

const router = express.Router();

// Helper to log audit entry
function logAudit(requestId, userId, userRole, userName, action, details, slaStatus = 'within_target') {
  db.prepare(`
    INSERT INTO audit_logs (request_id, user_id, user_role, user_name, action, details, sla_status, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, datetime('now'))
  `).run(requestId, userId, userRole, userName, action, details, slaStatus);
}

// GET /api/requests/:requestId/quotes - Get all quotes for a request
router.get('/:requestId/quotes', requireAuth, (req, res) => {
  try {
    const { requestId } = req.params;

    const request = db.prepare('SELECT * FROM requests WHERE id = ?').get(requestId);
    if (!request) {
      return res.status(404).json({ error: 'Request not found' });
    }

    const quotes = db.prepare(`
      SELECT q.*, v.name as vendor_display_name, v.phone as vendor_phone
      FROM quotes q
      LEFT JOIN vendors v ON q.vendor_id = v.id
      WHERE q.request_id = ?
      ORDER BY q.amount ASC
    `).all(requestId);

    res.json({ quotes });
  } catch (error) {
    console.error('Get quotes error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/requests/:requestId/quotes - Add a new quote
router.post('/:requestId/quotes', requireAuth, (req, res) => {
  try {
    const { requestId } = req.params;
    const { vendor_id, vendor_name, vendor_email, amount, delivery_days, scope, warranty } = req.body;
    const user = req.user;

    const request = db.prepare('SELECT * FROM requests WHERE id = ?').get(requestId);
    if (!request) {
      return res.status(404).json({ error: 'Request not found' });
    }

    if (!vendor_name || !amount) {
      return res.status(400).json({ error: 'Vendor name and amount are required' });
    }

    const result = db.prepare(`
      INSERT INTO quotes (request_id, vendor_id, vendor_name, vendor_email, amount, delivery_days, scope, warranty, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'received')
    `).run(requestId, vendor_id || null, vendor_name, vendor_email || null, amount, delivery_days || null, scope || null, warranty || null);

    logAudit(requestId, user.id, user.role, user.name, 'Quote Received', `Quote from ${vendor_name} for AED ${amount.toLocaleString()}`);

    const newQuote = db.prepare('SELECT * FROM quotes WHERE id = ?').get(result.lastInsertRowid);

    res.status(201).json({
      message: 'Quote added successfully',
      quote: newQuote
    });
  } catch (error) {
    console.error('Add quote error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/requests/:requestId/quotes/:quoteId/select - Select a quote (maintenance only)
router.post('/:requestId/quotes/:quoteId/select', requireRole(['maintenance']), (req, res) => {
  try {
    const { requestId, quoteId } = req.params;
    const user = req.user;

    const request = db.prepare('SELECT * FROM requests WHERE id = ?').get(requestId);
    if (!request) {
      return res.status(404).json({ error: 'Request not found' });
    }

    const quote = db.prepare('SELECT * FROM quotes WHERE id = ? AND request_id = ?').get(quoteId, requestId);
    if (!quote) {
      return res.status(404).json({ error: 'Quote not found' });
    }

    const now = new Date().toISOString();

    // Mark all other quotes as not_selected
    db.prepare(`
      UPDATE quotes SET status = 'not_selected' WHERE request_id = ? AND id != ?
    `).run(requestId, quoteId);

    // Mark selected quote
    db.prepare(`
      UPDATE quotes SET status = 'selected' WHERE id = ?
    `).run(quoteId);

    // Get required approver based on amount
    const approverInfo = getRequiredApprover(quote.amount);

    // Update request
    let newStatus = 'pending_approval';
    if (approverInfo.autoApprove) {
      // Auto-approve for amounts <= 500
      newStatus = 'approved';
      db.prepare(`
        UPDATE requests
        SET selected_quote_id = ?, estimated_cost = ?, status = ?, approved_at = ?, updated_at = ?
        WHERE id = ?
      `).run(quoteId, quote.amount, newStatus, now, now, requestId);

      logAudit(requestId, user.id, user.role, user.name, 'Quote Selected', `Selected ${quote.vendor_name} - AED ${quote.amount.toLocaleString()}`);
      logAudit(requestId, user.id, user.role, user.name, 'Auto-Approved', approverInfo.description);
    } else {
      db.prepare(`
        UPDATE requests
        SET selected_quote_id = ?, estimated_cost = ?, status = ?, updated_at = ?
        WHERE id = ?
      `).run(quoteId, quote.amount, newStatus, now, requestId);

      const slaStatus = calculateSlaStatus(request.priority, request.created_at, now);
      logAudit(requestId, user.id, user.role, user.name, 'Quote Selected', `Selected ${quote.vendor_name} - AED ${quote.amount.toLocaleString()}`);
      logAudit(requestId, null, 'system', 'System', `Pending ${approverInfo.title} Approval`, approverInfo.description, slaStatus);
    }

    const updatedRequest = db.prepare('SELECT * FROM requests WHERE id = ?').get(requestId);

    res.json({
      message: approverInfo.autoApprove ? 'Quote selected and auto-approved' : 'Quote selected - pending approval',
      request: updatedRequest,
      approver_info: approverInfo
    });
  } catch (error) {
    console.error('Select quote error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/vendors - Get all vendors
router.get('/vendors', requireAuth, (req, res) => {
  try {
    const { category, amc_only } = req.query;

    let query = 'SELECT * FROM vendors WHERE active = 1';
    const params = [];

    if (category) {
      query += ' AND category = ?';
      params.push(category);
    }

    if (amc_only === 'true') {
      query += ' AND is_amc = 1';
    }

    query += ' ORDER BY name';

    const vendors = db.prepare(query).all(...params);
    res.json({ vendors });
  } catch (error) {
    console.error('Get vendors error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
