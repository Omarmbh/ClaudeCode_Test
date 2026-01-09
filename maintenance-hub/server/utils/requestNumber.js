import db from '../db/database.js';

/**
 * Generate the next request number in format MR-YYYY-NNNN
 * @returns {string} - Next sequential request number
 */
export function generateRequestNumber() {
  const currentYear = new Date().getFullYear();
  const prefix = `MR-${currentYear}-`;

  // Find the highest existing request number for this year
  const result = db.prepare(`
    SELECT request_number
    FROM requests
    WHERE request_number LIKE ?
    ORDER BY request_number DESC
    LIMIT 1
  `).get(`${prefix}%`);

  let nextNumber = 1;

  if (result && result.request_number) {
    // Extract the number portion and increment
    const lastNumber = parseInt(result.request_number.split('-')[2], 10);
    nextNumber = lastNumber + 1;
  }

  // Format with leading zeros (4 digits)
  const paddedNumber = String(nextNumber).padStart(4, '0');
  return `${prefix}${paddedNumber}`;
}

/**
 * Determine the required approver based on amount thresholds
 * Based on BHP Operating Model approval hierarchy:
 * - Up to AED 500: Head Engineer (auto-approval)
 * - AED 501 - 5,000: Financial Manager (MA)
 * - AED 5,001 - 25,000: General Manager (RY)
 * - Above AED 25,000: Chairman (ABH) with GM endorsement
 *
 * @param {number} amount - The amount to check
 * @returns {object} - Approver information
 */
export function getRequiredApprover(amount) {
  if (amount <= 500) {
    return {
      level: 'head_engineer',
      title: 'Head Engineer',
      autoApprove: true,
      description: 'Auto-approved by Head Engineer (within AED 500 threshold)'
    };
  } else if (amount <= 5000) {
    return {
      level: 'fm',
      title: 'Financial Manager',
      autoApprove: false,
      description: 'Requires FM approval (AED 501 - 5,000)'
    };
  } else if (amount <= 25000) {
    return {
      level: 'gm',
      title: 'General Manager',
      autoApprove: false,
      description: 'Requires GM approval (AED 5,001 - 25,000)'
    };
  } else {
    return {
      level: 'chairman',
      title: 'Chairman',
      autoApprove: false,
      requiresEndorsement: true,
      endorser: 'General Manager',
      description: 'Requires Chairman approval with GM endorsement (above AED 25,000)'
    };
  }
}

/**
 * Get approval threshold info for display
 * @returns {array} - Array of threshold info objects
 */
export function getApprovalThresholds() {
  return [
    { max: 500, approver: 'Head Engineer', auto: true },
    { min: 501, max: 5000, approver: 'Financial Manager (MA)' },
    { min: 5001, max: 25000, approver: 'General Manager (RY)' },
    { min: 25001, approver: 'Chairman (ABH) + GM Endorsement' }
  ];
}
