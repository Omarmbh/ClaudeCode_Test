import React from 'react';

function MetricCard({ icon, label, value, color = '#14b8a6', onClick, trend }) {
  return (
    <div
      style={{
        ...styles.card,
        cursor: onClick ? 'pointer' : 'default',
      }}
      onClick={onClick}
    >
      <div style={styles.header}>
        <span style={{ ...styles.icon, color }}>{icon}</span>
        <span style={styles.label}>{label}</span>
      </div>
      <div style={styles.valueRow}>
        <span style={{ ...styles.value, color }}>{value}</span>
        {trend && (
          <span
            style={{
              ...styles.trend,
              color: trend > 0 ? '#22c55e' : trend < 0 ? '#ef4444' : '#64748b',
            }}
          >
            {trend > 0 ? '↑' : trend < 0 ? '↓' : '→'} {Math.abs(trend)}%
          </span>
        )}
      </div>
    </div>
  );
}

const styles = {
  card: {
    background: 'rgba(30, 41, 59, 0.6)',
    border: '1px solid rgba(148, 163, 184, 0.1)',
    borderRadius: '12px',
    padding: '20px',
    transition: 'all 0.2s',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    marginBottom: '12px',
  },
  icon: {
    fontSize: '20px',
  },
  label: {
    fontSize: '13px',
    color: '#94a3b8',
    fontWeight: '500',
  },
  valueRow: {
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  value: {
    fontSize: '32px',
    fontWeight: '700',
    fontFamily: "'JetBrains Mono', monospace",
    lineHeight: 1,
  },
  trend: {
    fontSize: '12px',
    fontWeight: '500',
  },
};

export default MetricCard;
