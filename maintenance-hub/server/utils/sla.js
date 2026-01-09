// SLA Calculation utilities for BHP Maintenance Hub
// Based on BHP Operating Model priority-based targets

// SLA targets in minutes
const SLA_TARGETS = {
  critical: {
    response: 60,      // 1 hour
    resolution: 480    // 8 hours
  },
  high: {
    response: 240,     // 4 hours
    resolution: 2880   // 48 hours
  },
  medium: {
    response: 1440,    // 24 hours
    resolution: 7200   // 5 days
  },
  low: {
    response: 2880,    // 48 hours
    resolution: 14400  // 10 days
  },
  scheduled: {
    response: null,    // No SLA
    resolution: null
  }
};

/**
 * Calculate SLA status based on priority and elapsed time
 * @param {string} priority - Request priority (critical, high, medium, low, scheduled)
 * @param {Date|string} createdAt - When the request was created
 * @param {Date|string} currentTime - Current time (defaults to now)
 * @param {string} type - 'response' or 'resolution'
 * @returns {string} - SLA status: 'within_target', 'at_risk', 'breached', or 'na'
 */
export function calculateSlaStatus(priority, createdAt, currentTime = new Date(), type = 'response') {
  // Scheduled priority has no SLA
  if (priority === 'scheduled') {
    return 'na';
  }

  const targets = SLA_TARGETS[priority];
  if (!targets) {
    return 'na';
  }

  const targetMinutes = targets[type];
  if (!targetMinutes) {
    return 'na';
  }

  const created = new Date(createdAt);
  const current = new Date(currentTime);
  const elapsedMinutes = (current - created) / (1000 * 60);

  // Within 75% of target = within_target
  // Between 75% and 100% = at_risk
  // Over 100% = breached
  const atRiskThreshold = targetMinutes * 0.75;

  if (elapsedMinutes < atRiskThreshold) {
    return 'within_target';
  } else if (elapsedMinutes <= targetMinutes) {
    return 'at_risk';
  } else {
    return 'breached';
  }
}

/**
 * Get SLA target display string for a priority
 * @param {string} priority - Request priority
 * @param {string} type - 'response' or 'resolution'
 * @returns {string} - Human readable target time
 */
export function getSlaTargetDisplay(priority, type = 'response') {
  if (priority === 'scheduled') {
    return 'No SLA';
  }

  const targets = SLA_TARGETS[priority];
  if (!targets || !targets[type]) {
    return 'N/A';
  }

  const minutes = targets[type];
  if (minutes < 60) {
    return `${minutes} minutes`;
  } else if (minutes < 1440) {
    return `${minutes / 60} hours`;
  } else {
    return `${minutes / 1440} days`;
  }
}

/**
 * Get all SLA targets for display
 * @returns {object} - SLA targets object
 */
export function getAllSlaTargets() {
  return {
    critical: { label: 'Critical', response: '1 hour', resolution: '8 hours' },
    high: { label: 'High', response: '4 hours', resolution: '48 hours' },
    medium: { label: 'Medium', response: '24 hours', resolution: '5 days' },
    low: { label: 'Low', response: '48 hours', resolution: '10 days' },
    scheduled: { label: 'Scheduled', response: 'No SLA', resolution: 'No SLA' }
  };
}
