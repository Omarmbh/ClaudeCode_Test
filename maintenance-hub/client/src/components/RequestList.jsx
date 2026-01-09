import React from 'react';

function RequestList({ requests, selectedId, onSelect, filter, onFilterChange }) {
  const filters = [
    { key: 'all', label: 'All' },
    { key: 'critical', label: 'Critical' },
    { key: 'pending', label: 'Pending' },
    { key: 'completed', label: 'Completed' },
  ];

  const getPriorityColor = (priority) => {
    const colors = {
      critical: '#ef4444',
      high: '#f97316',
      medium: '#f59e0b',
      low: '#22c55e',
      scheduled: '#6b7280',
    };
    return colors[priority] || '#6b7280';
  };

  const getStatusBadge = (status) => {
    const badges = {
      new: { label: 'New', color: '#3b82f6' },
      acknowledged: { label: 'Acknowledged', color: '#06b6d4' },
      pending_quotes: { label: 'Pending Quotes', color: '#8b5cf6' },
      pending_approval: { label: 'Pending Approval', color: '#f59e0b' },
      approved: { label: 'Approved', color: '#10b981' },
      in_progress: { label: 'In Progress', color: '#3b82f6' },
      pending_verification: { label: 'Pending Verification', color: '#8b5cf6' },
      completed: { label: 'Completed', color: '#22c55e' },
      closed: { label: 'Closed', color: '#64748b' },
      rejected: { label: 'Rejected', color: '#ef4444' },
      on_hold: { label: 'On Hold', color: '#f97316' },
    };
    return badges[status] || { label: status, color: '#64748b' };
  };

  const getRelativeTime = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  const filteredRequests = requests.filter((r) => {
    if (filter === 'all') return true;
    if (filter === 'critical') return r.priority === 'critical';
    if (filter === 'pending') return ['pending_quotes', 'pending_approval', 'in_progress'].includes(r.status);
    if (filter === 'completed') return ['completed', 'closed'].includes(r.status);
    return true;
  });

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h3 style={styles.title}>Maintenance Requests</h3>
        <div style={styles.tabs}>
          {filters.map((f) => (
            <button
              key={f.key}
              style={{
                ...styles.tab,
                ...(filter === f.key ? styles.tabActive : {}),
              }}
              onClick={() => onFilterChange(f.key)}
            >
              {f.label}
              {f.key === 'critical' && requests.filter((r) => r.priority === 'critical').length > 0 && (
                <span style={styles.tabBadge}>
                  {requests.filter((r) => r.priority === 'critical' && !['completed', 'closed', 'rejected'].includes(r.status)).length}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      <div style={styles.list}>
        {filteredRequests.length === 0 ? (
          <div style={styles.empty}>
            <span style={styles.emptyIcon}>📋</span>
            <p style={styles.emptyText}>No requests found</p>
          </div>
        ) : (
          filteredRequests.map((request) => {
            const statusBadge = getStatusBadge(request.status);
            return (
              <div
                key={request.id}
                style={{
                  ...styles.item,
                  ...(selectedId === request.id ? styles.itemSelected : {}),
                }}
                onClick={() => onSelect(request)}
              >
                <div style={styles.itemHeader}>
                  <span
                    style={{
                      ...styles.priorityDot,
                      background: getPriorityColor(request.priority),
                    }}
                  />
                  <span style={styles.itemTitle}>{request.title}</span>
                  {request.amc_covered === 1 && (
                    <span style={styles.amcBadge}>AMC</span>
                  )}
                </div>
                <div style={styles.itemMeta}>
                  <span style={styles.requestNumber}>{request.request_number}</span>
                  <span style={styles.separator}>•</span>
                  <span style={styles.property}>{request.property_name}</span>
                  <span style={styles.separator}>•</span>
                  <span style={styles.category}>{request.category}</span>
                </div>
                <div style={styles.itemFooter}>
                  <span
                    style={{
                      ...styles.statusBadge,
                      background: `${statusBadge.color}20`,
                      color: statusBadge.color,
                      borderColor: `${statusBadge.color}40`,
                    }}
                  >
                    {statusBadge.label}
                  </span>
                  <span style={styles.time}>{getRelativeTime(request.created_at)}</span>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    background: 'rgba(30, 41, 59, 0.6)',
    border: '1px solid rgba(148, 163, 184, 0.1)',
    borderRadius: '12px',
    overflow: 'hidden',
  },
  header: {
    padding: '16px 20px',
    borderBottom: '1px solid rgba(148, 163, 184, 0.1)',
  },
  title: {
    fontSize: '16px',
    fontWeight: '600',
    color: '#e2e8f0',
    marginBottom: '12px',
  },
  tabs: {
    display: 'flex',
    gap: '4px',
  },
  tab: {
    padding: '6px 12px',
    fontSize: '13px',
    fontWeight: '500',
    background: 'transparent',
    border: 'none',
    borderRadius: '6px',
    color: '#64748b',
    cursor: 'pointer',
    transition: 'all 0.2s',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  },
  tabActive: {
    background: 'rgba(20, 184, 166, 0.1)',
    color: '#14b8a6',
  },
  tabBadge: {
    padding: '1px 6px',
    fontSize: '10px',
    fontWeight: '700',
    background: '#ef4444',
    color: '#fff',
    borderRadius: '10px',
  },
  list: {
    maxHeight: '500px',
    overflowY: 'auto',
  },
  empty: {
    padding: '48px 20px',
    textAlign: 'center',
  },
  emptyIcon: {
    fontSize: '32px',
    marginBottom: '8px',
    display: 'block',
  },
  emptyText: {
    color: '#64748b',
    fontSize: '14px',
  },
  item: {
    padding: '16px 20px',
    borderBottom: '1px solid rgba(148, 163, 184, 0.05)',
    cursor: 'pointer',
    transition: 'background 0.2s',
  },
  itemSelected: {
    background: 'rgba(20, 184, 166, 0.05)',
    borderLeft: '3px solid #14b8a6',
  },
  itemHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    marginBottom: '6px',
  },
  priorityDot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    flexShrink: 0,
  },
  itemTitle: {
    fontSize: '14px',
    fontWeight: '500',
    color: '#e2e8f0',
    flex: 1,
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },
  amcBadge: {
    padding: '2px 6px',
    fontSize: '9px',
    fontWeight: '700',
    background: 'rgba(139, 92, 246, 0.15)',
    color: '#8b5cf6',
    border: '1px solid rgba(139, 92, 246, 0.3)',
    borderRadius: '4px',
    letterSpacing: '0.5px',
  },
  itemMeta: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '12px',
    color: '#64748b',
    marginBottom: '8px',
    marginLeft: '18px',
  },
  requestNumber: {
    fontFamily: "'JetBrains Mono', monospace",
    color: '#94a3b8',
  },
  separator: {
    color: '#475569',
  },
  property: {},
  category: {},
  itemFooter: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginLeft: '18px',
  },
  statusBadge: {
    padding: '3px 8px',
    fontSize: '11px',
    fontWeight: '500',
    borderRadius: '4px',
    border: '1px solid',
  },
  time: {
    fontSize: '11px',
    color: '#475569',
    fontFamily: "'JetBrains Mono', monospace",
  },
};

export default RequestList;
