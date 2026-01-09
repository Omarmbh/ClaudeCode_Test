import React from 'react';

function QuoteCard({ quote, isSelected, canSelect, onSelect }) {
  return (
    <div
      style={{
        ...styles.card,
        ...(isSelected ? styles.cardSelected : {}),
        ...(canSelect ? styles.cardClickable : {}),
      }}
      onClick={canSelect ? onSelect : undefined}
    >
      <div style={styles.header}>
        <div style={styles.vendorInfo}>
          <span style={styles.vendorName}>{quote.vendor_name}</span>
          {quote.vendor_email && (
            <span style={styles.vendorEmail}>{quote.vendor_email}</span>
          )}
        </div>
        <div style={styles.amountContainer}>
          <span style={styles.amount}>
            AED {quote.amount.toLocaleString()}
          </span>
          {isSelected && <span style={styles.selectedBadge}>Selected</span>}
          {quote.status === 'not_selected' && (
            <span style={styles.notSelectedBadge}>Not Selected</span>
          )}
        </div>
      </div>

      <div style={styles.details}>
        {quote.delivery_days && (
          <div style={styles.detailItem}>
            <span style={styles.detailLabel}>Delivery</span>
            <span style={styles.detailValue}>{quote.delivery_days} days</span>
          </div>
        )}
        {quote.warranty && (
          <div style={styles.detailItem}>
            <span style={styles.detailLabel}>Warranty</span>
            <span style={styles.detailValue}>{quote.warranty}</span>
          </div>
        )}
      </div>

      {quote.scope && (
        <p style={styles.scope}>{quote.scope}</p>
      )}

      {canSelect && !isSelected && (
        <button style={styles.selectButton}>
          Select This Quote
        </button>
      )}
    </div>
  );
}

const styles = {
  card: {
    background: 'rgba(15, 23, 42, 0.5)',
    border: '1px solid rgba(148, 163, 184, 0.1)',
    borderRadius: '8px',
    padding: '16px',
    transition: 'all 0.2s',
  },
  cardSelected: {
    background: 'rgba(16, 185, 129, 0.05)',
    borderColor: 'rgba(16, 185, 129, 0.3)',
  },
  cardClickable: {
    cursor: 'pointer',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '12px',
  },
  vendorInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
  },
  vendorName: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#e2e8f0',
  },
  vendorEmail: {
    fontSize: '12px',
    color: '#64748b',
  },
  amountContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    gap: '4px',
  },
  amount: {
    fontSize: '18px',
    fontWeight: '700',
    color: '#14b8a6',
    fontFamily: "'JetBrains Mono', monospace",
  },
  selectedBadge: {
    padding: '2px 8px',
    fontSize: '10px',
    fontWeight: '600',
    background: 'rgba(16, 185, 129, 0.15)',
    color: '#10b981',
    border: '1px solid rgba(16, 185, 129, 0.3)',
    borderRadius: '4px',
    textTransform: 'uppercase',
  },
  notSelectedBadge: {
    padding: '2px 8px',
    fontSize: '10px',
    fontWeight: '600',
    background: 'rgba(100, 116, 139, 0.15)',
    color: '#64748b',
    border: '1px solid rgba(100, 116, 139, 0.3)',
    borderRadius: '4px',
  },
  details: {
    display: 'flex',
    gap: '24px',
    marginBottom: '8px',
  },
  detailItem: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
  },
  detailLabel: {
    fontSize: '10px',
    fontWeight: '500',
    color: '#64748b',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  detailValue: {
    fontSize: '13px',
    color: '#94a3b8',
  },
  scope: {
    fontSize: '13px',
    color: '#64748b',
    lineHeight: '1.5',
    margin: '8px 0 0',
    paddingTop: '8px',
    borderTop: '1px solid rgba(148, 163, 184, 0.1)',
  },
  selectButton: {
    marginTop: '12px',
    padding: '8px 16px',
    fontSize: '12px',
    fontWeight: '600',
    background: 'rgba(20, 184, 166, 0.1)',
    color: '#14b8a6',
    border: '1px solid rgba(20, 184, 166, 0.3)',
    borderRadius: '6px',
    cursor: 'pointer',
    transition: 'all 0.2s',
    width: '100%',
  },
};

export default QuoteCard;
