import React from 'react';

function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.left}>
        <span style={styles.copyright}>
          BHP Real Estate Holdings © 2026
        </span>
      </div>
      <div style={styles.center}>
        <div style={styles.integrations}>
          <span style={styles.integrationLabel}>Integrations:</span>
          <div style={styles.integration}>
            <span style={styles.statusDot} />
            <span>EPMS</span>
          </div>
          <div style={styles.integration}>
            <span style={styles.statusDot} />
            <span>Accounts</span>
          </div>
          <div style={styles.integration}>
            <span style={styles.statusDot} />
            <span>Vendors</span>
          </div>
        </div>
      </div>
      <div style={styles.right}>
        <span style={styles.version}>v1.0.0</span>
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    position: 'fixed',
    bottom: 0,
    left: 0,
    right: 0,
    height: '40px',
    background: 'rgba(15, 23, 42, 0.95)',
    borderTop: '1px solid rgba(148, 163, 184, 0.1)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 24px',
    fontSize: '11px',
    color: '#64748b',
    zIndex: 999,
    backdropFilter: 'blur(10px)',
  },
  left: {
    display: 'flex',
    alignItems: 'center',
  },
  copyright: {
    fontFamily: "'JetBrains Mono', monospace",
  },
  center: {
    display: 'flex',
    alignItems: 'center',
  },
  integrations: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  },
  integrationLabel: {
    color: '#475569',
    marginRight: '4px',
  },
  integration: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontFamily: "'JetBrains Mono', monospace",
  },
  statusDot: {
    width: '6px',
    height: '6px',
    borderRadius: '50%',
    background: '#22c55e',
  },
  right: {
    display: 'flex',
    alignItems: 'center',
  },
  version: {
    fontFamily: "'JetBrains Mono', monospace",
    color: '#475569',
  },
};

export default Footer;
