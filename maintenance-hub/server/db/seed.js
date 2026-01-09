import bcrypt from 'bcrypt';
import db from './database.js';

const SALT_ROUNDS = 10;

export async function seedDatabase() {
  // Check if database already has data
  const existingUsers = db.prepare('SELECT COUNT(*) as count FROM users').get();
  if (existingUsers.count > 0) {
    console.log('Database already seeded, skipping...');
    return;
  }

  console.log('Seeding database...');

  // Hash password for all users
  const passwordHash = await bcrypt.hash('demo123', SALT_ROUNDS);

  // Seed Properties
  const insertProperty = db.prepare('INSERT INTO properties (name, address) VALUES (?, ?)');
  insertProperty.run('Al Reem Tower', 'Al Reem Island, Abu Dhabi, UAE');
  insertProperty.run('Marina Mall', 'Marina Mall District, Abu Dhabi, UAE');

  // Seed Users
  const insertUser = db.prepare(`
    INSERT INTO users (email, password_hash, role, name, title, unit, department, phone, property_id)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  // Tenants
  insertUser.run('tenant@bhp.ae', passwordHash, 'tenant', 'Ahmed Al-Rashid', null, 'Office 401, Al Reem Tower', null, '+971-50-123-4567', 1);
  insertUser.run('tenant2@bhp.ae', passwordHash, 'tenant', 'Sara Trading LLC', null, 'Shop G-12, Marina Mall', null, '+971-50-234-5678', 2);

  // Maintenance
  insertUser.run('maintenance@bhp.ae', passwordHash, 'maintenance', 'Rashid', 'Head Engineer', null, 'Maintenance', '+971-50-345-6789', null);

  // Management
  insertUser.run('fm@bhp.ae', passwordHash, 'management', 'Mohammad Aser', 'Financial Manager', null, 'Executive', '+971-50-456-7890', null);
  insertUser.run('gm@bhp.ae', passwordHash, 'management', 'Ramzi Yacoub', 'General Manager', null, 'Executive', '+971-50-567-8901', null);
  insertUser.run('chairman@bhp.ae', passwordHash, 'management', 'ABH', 'Chairman', null, 'Board', '+971-50-678-9012', null);

  // Accounts
  insertUser.run('accounts@bhp.ae', passwordHash, 'accounts', 'Matthew', 'Admin Manager', null, 'Accounts', '+971-50-789-0123', null);

  // Seed Vendors
  const insertVendor = db.prepare(`
    INSERT INTO vendors (name, email, phone, category, is_amc, amc_contract_id)
    VALUES (?, ?, ?, ?, ?, ?)
  `);

  insertVendor.run('CoolTech HVAC LLC', 'info@cooltech.ae', '+971-2-123-4567', 'HVAC', 0, null);
  insertVendor.run('Emirates Climate Control', 'sales@emiratesclimate.ae', '+971-2-234-5678', 'HVAC', 0, null);
  insertVendor.run('Abu Dhabi Plumbing Co.', 'service@adplumbing.ae', '+971-2-345-6789', 'Plumbing', 0, null);
  insertVendor.run('Quick Fix Services', 'help@quickfix.ae', '+971-2-456-7890', 'Plumbing', 0, null);
  insertVendor.run('Emirates Maintenance', 'info@emiratesmaintenance.ae', '+971-2-567-8901', 'General', 0, null);
  insertVendor.run('Premium Flooring LLC', 'sales@premiumflooring.ae', '+971-2-678-9012', 'General', 0, null);
  insertVendor.run('Schindler Emirates', 'service@schindler.ae', '+971-2-789-0123', 'Elevator', 1, 'AMC-2025-ELV-001');

  // Seed Sample Requests
  const now = new Date().toISOString();
  const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();
  const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
  const twoDaysAgo = new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString();
  const threeDaysAgo = new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString();

  const insertRequest = db.prepare(`
    INSERT INTO requests (request_number, title, description, category, priority, status, tenant_id, property_id, amc_covered, amc_vendor_id, estimated_cost, selected_quote_id, acknowledged_at, approved_at, completed_at, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  // Request 1: Pending Quotes (HVAC issue)
  insertRequest.run(
    'MR-2026-0001',
    'AC Unit Not Cooling - Office 401',
    'The main AC unit in Office 401 has stopped cooling effectively. Temperature remains at 28°C despite being set to 22°C. Affecting work environment for 15 employees.',
    'HVAC',
    'high',
    'pending_quotes',
    1, // Ahmed tenant
    1, // Al Reem Tower
    0, null, null, null,
    oneHourAgo,
    null, null,
    twoDaysAgo,
    oneHourAgo
  );

  // Request 2: Approved (Plumbing - ready for work)
  insertRequest.run(
    'MR-2026-0002',
    'Water Leak in Restroom - Floor 3',
    'Significant water leak from pipe joint in the third floor restroom. Water pooling on floor creating safety hazard.',
    'Plumbing',
    'critical',
    'approved',
    1,
    1,
    0, null, 3500.00, 1,
    oneDayAgo,
    oneHourAgo, null,
    threeDaysAgo,
    oneHourAgo
  );

  // Request 3: AMC Covered - Elevator (Completed)
  insertRequest.run(
    'MR-2026-0003',
    'Elevator Maintenance - Quarterly Service',
    'Scheduled quarterly maintenance for elevator in Al Reem Tower. Covered under AMC contract AMC-2025-ELV-001.',
    'Elevator',
    'scheduled',
    'completed',
    1,
    1,
    1, 7, // Schindler
    0, null,
    threeDaysAgo,
    null,
    oneDayAgo,
    threeDaysAgo,
    oneDayAgo
  );

  // Request 4: Pending Approval (High value - needs GM)
  insertRequest.run(
    'MR-2026-0004',
    'Replace Flooring - Shop G-12',
    'Complete replacement of damaged flooring in Shop G-12. Heavy foot traffic has caused significant wear. Tenant requesting upgrade to premium tiles.',
    'General',
    'medium',
    'pending_approval',
    2, // Sara Trading
    2, // Marina Mall
    0, null, 12500.00, 4,
    twoDaysAgo,
    null, null,
    threeDaysAgo,
    twoDaysAgo
  );

  // Seed Quotes for Request 1 (pending quotes)
  const insertQuote = db.prepare(`
    INSERT INTO quotes (request_id, vendor_id, vendor_name, vendor_email, amount, delivery_days, scope, warranty, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  insertQuote.run(1, 1, 'CoolTech HVAC LLC', 'info@cooltech.ae', 2800.00, 3, 'Full AC unit inspection and repair including refrigerant top-up', '6 months parts and labor', 'received');
  insertQuote.run(1, 2, 'Emirates Climate Control', 'sales@emiratesclimate.ae', 3200.00, 2, 'Compressor replacement and system flush', '12 months warranty', 'received');

  // Seed Quotes for Request 2 (approved - one selected)
  insertQuote.run(2, 3, 'Abu Dhabi Plumbing Co.', 'service@adplumbing.ae', 3500.00, 1, 'Emergency pipe joint repair with waterproofing', '12 months', 'selected');
  insertQuote.run(2, 4, 'Quick Fix Services', 'help@quickfix.ae', 3800.00, 2, 'Pipe replacement and area renovation', '6 months', 'not_selected');
  insertQuote.run(2, 5, 'Emirates Maintenance', 'info@emiratesmaintenance.ae', 4200.00, 1, 'Full pipe section replacement with premium materials', '24 months', 'not_selected');

  // Seed Quotes for Request 4 (pending GM approval)
  insertQuote.run(4, 5, 'Emirates Maintenance', 'info@emiratesmaintenance.ae', 12500.00, 7, 'Complete flooring replacement with mid-grade tiles', '12 months', 'selected');
  insertQuote.run(4, 6, 'Premium Flooring LLC', 'sales@premiumflooring.ae', 15800.00, 5, 'Premium porcelain tiles with professional installation', '24 months', 'not_selected');
  insertQuote.run(4, 5, 'Emirates Maintenance', 'info@emiratesmaintenance.ae', 9500.00, 10, 'Standard vinyl flooring replacement', '6 months', 'not_selected');

  // Seed Audit Logs
  const insertAudit = db.prepare(`
    INSERT INTO audit_logs (request_id, user_id, user_role, user_name, action, details, sla_status, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);

  // Audit logs for Request 1
  insertAudit.run(1, 1, 'tenant', 'Ahmed Al-Rashid', 'Request Created', 'New maintenance request submitted', 'within_target', twoDaysAgo);
  insertAudit.run(1, 3, 'maintenance', 'Rashid', 'Request Acknowledged', 'Request reviewed and acknowledged by maintenance team', 'within_target', oneHourAgo);
  insertAudit.run(1, 3, 'maintenance', 'Rashid', 'Quotes Requested', 'Initiated quote collection from 3 vendors', 'within_target', oneHourAgo);

  // Audit logs for Request 2
  insertAudit.run(2, 1, 'tenant', 'Ahmed Al-Rashid', 'Request Created', 'Emergency water leak reported', 'within_target', threeDaysAgo);
  insertAudit.run(2, 3, 'maintenance', 'Rashid', 'Request Acknowledged', 'Critical priority - immediate response', 'within_target', threeDaysAgo);
  insertAudit.run(2, 3, 'maintenance', 'Rashid', 'Quote Selected', 'Selected Abu Dhabi Plumbing Co. - AED 3,500', 'within_target', oneDayAgo);
  insertAudit.run(2, 4, 'management', 'Mohammad Aser', 'Approved', 'FM approval granted - within threshold', 'within_target', oneHourAgo);

  // Audit logs for Request 3 (AMC)
  insertAudit.run(3, 1, 'tenant', 'Ahmed Al-Rashid', 'Request Created', 'Scheduled elevator maintenance', 'na', threeDaysAgo);
  insertAudit.run(3, 3, 'maintenance', 'Rashid', 'AMC Identified', 'Covered under Schindler AMC contract AMC-2025-ELV-001', 'na', threeDaysAgo);
  insertAudit.run(3, null, 'system', 'System', 'Work Started', 'Schindler technician dispatched', 'na', twoDaysAgo);
  insertAudit.run(3, 3, 'maintenance', 'Rashid', 'Work Verified', 'Quarterly maintenance completed successfully', 'na', oneDayAgo);

  // Audit logs for Request 4
  insertAudit.run(4, 2, 'tenant', 'Sara Trading LLC', 'Request Created', 'Flooring replacement request', 'within_target', threeDaysAgo);
  insertAudit.run(4, 3, 'maintenance', 'Rashid', 'Request Acknowledged', 'Site inspection completed', 'within_target', twoDaysAgo);
  insertAudit.run(4, 3, 'maintenance', 'Rashid', 'Quote Selected', 'Selected Emirates Maintenance - AED 12,500', 'within_target', twoDaysAgo);
  insertAudit.run(4, null, 'system', 'System', 'Pending GM Approval', 'Amount exceeds AED 5,000 threshold - requires GM approval', 'at_risk', twoDaysAgo);

  // Seed Four Doc Pack for completed request
  const insertDocPack = db.prepare(`
    INSERT INTO four_doc_packs (request_id, invoice_received, receipt_received, far_required, far_received, payment_copy_received, complete)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);
  insertDocPack.run(3, 1, 1, 0, 0, 1, 1);

  console.log('Database seeded successfully!');
}
