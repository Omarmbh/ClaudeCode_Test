import React from 'react';

function AuditTimeline({ logs }) {
  const getSlaColor = (slaStatus) => {
    const colors = {
      within_target: '#22c55e',
      at_risk: '#f59e0b',
      breached: '#ef4444',
      na: '#64748b',
    };
    return colors[slaStatus] || '#64748b';
  };

  const getActionIcon = (action) => {
    const icons = {
      'Request Created': '📝',
      'Request Acknowledged': '✓',
      'Quotes Requested': '📋',
      'Quote Received': '📨',
      'Quote Selected': '✓',
      'AMC Identified': '🔧',
      'Auto-Approved': '✓',
      'Pending FM Approval': '⏳',
      'Pending GM Approval': '⏳',
      'Pending Chairman Approval': '⏳',
      'Approved': '✓',
      'Rejected': '✕',
      'Discount Requested': '💰',
      'Work Started': '🔨',
      'Work Completed': '✓',
      'Work Verified': '✓',
      'Payment Processed': '💳',
      'Status Changed': '↻',
    };

    for (const [key, icon] of Object.entries(icons)) {
      if (action.toLowerCase().includes(key.toLowerCase())) {
        return icon;
      }
    }
    return '•';
  };

  const formatDateTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div style={styles.timeline}>
      {logs.map((log, index) => (
        <div key={log.id} style={styles.entry}>
          <div style={styles.lineContainer}>
            <div
              style={{
                ...styles.dot,
                background: getSlaColor(log.sla_status),
                boxShadow: `0 0 8px ${getSlaColor(log.sla_status)}40`,
              }}
            />
            {index < logs.length - 1 && <div style={styles.line} />}
          </div>
          <div style={styles.content}>
            <div style={styles.header}>
              <span style={styles.icon}>{getActionIcon(log.action)}</span>
              <span style={styles.action}>{log.action}</span>
              <span
                style={{
                  ...styles.slaBadge,
                  background: `${getSlaColor(log.sla_status)}20`,
                  color: getSlaColor(log.sla_status),
                }}
              >
                {log.sla_status === 'within_target' && 'On Track'}
                {log.sla_status === 'at_risk' && 'At Risk'}
                {log.sla_status === 'breached' && 'Breached'}
                {log.sla_status === 'na' && 'N/A'}
              </span>
            </div>
            <div style={styles.meta}>
              <span style={styles.actor}>
                {log.user_name || 'System'}
                {log.user_role && log.user_role !== 'system' && (
                  <span style={styles.role}> ({log.user_role})</span>
                )}
              </span>
              <span style={styles.separator}>•</span>
              <span style={styles.time}>{formatDateTime(log.created_at)}</span>
            </div>
            {log.details && (
              <p style={styles.details}>{log.details}</p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

const styles = {
  timeline: {
    display: 'flex',
    flexDirection: 'column',
  },
  entry: {
    display: 'flex',
    gap: '16px',
  },
  lineContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    width: '16px',
    flexShrink: 0,
  },
  dot: {
    width: '12px',
    height: '12px',
    borderRadius: '50%',
    flexShrink: 0,
    marginTop: '4px',
  },
  line: {
    flex: 1,
    width: '2px',
    background: 'rgba(148, 163, 184, 0.15)',
    marginTop: '4px',
    marginBottom: '4px',
  },
  content: {
    flex: 1,
    paddingBottom: '20px',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '4px',
    flexWrap: 'wrap',
  },
  icon: {
    fontSize: '14px',
  },
  action: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#e2e8f0',
  },
  slaBadge: {
    padding: '2px 6px',
    fontSize: '9px',
    fontWeight: '600',
    borderRadius: '4px',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  meta: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '12px',
    marginBottom: '4px',
  },
  actor: {
    color: '#94a3b8',
  },
  role: {
    color: '#64748b',
  },
  separator: {
    color: '#475569',
  },
  time: {
    fontFamily: "'JetBrains Mono', monospace",
    color: '#64748b',
    fontSize: '11px',
  },
  details: {
    fontSize: '13px',
    color: '#64748b',
    lineHeight: '1.5',
    marginTop: '4px',
  },
};

export default AuditTimeline;
