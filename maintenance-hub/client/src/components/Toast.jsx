import React from 'react';

function Toast({ message, type = 'success', onClose }) {
  const getTypeStyles = () => {
    switch (type) {
      case 'success':
        return {
          background: 'rgba(16, 185, 129, 0.15)',
          borderColor: 'rgba(16, 185, 129, 0.3)',
          iconColor: '#10b981',
          icon: '✓',
        };
      case 'error':
        return {
          background: 'rgba(239, 68, 68, 0.15)',
          borderColor: 'rgba(239, 68, 68, 0.3)',
          iconColor: '#ef4444',
          icon: '✕',
        };
      case 'warning':
        return {
          background: 'rgba(245, 158, 11, 0.15)',
          borderColor: 'rgba(245, 158, 11, 0.3)',
          iconColor: '#f59e0b',
          icon: '!',
        };
      default:
        return {
          background: 'rgba(59, 130, 246, 0.15)',
          borderColor: 'rgba(59, 130, 246, 0.3)',
          iconColor: '#3b82f6',
          icon: 'i',
        };
    }
  };

  const typeStyles = getTypeStyles();

  return (
    <div
      style={{
        ...styles.toast,
        background: typeStyles.background,
        borderColor: typeStyles.borderColor,
      }}
    >
      <span
        style={{
          ...styles.icon,
          color: typeStyles.iconColor,
        }}
      >
        {typeStyles.icon}
      </span>
      <span style={styles.message}>{message}</span>
      <button style={styles.closeButton} onClick={onClose}>
        ×
      </button>
    </div>
  );
}

const styles = {
  toast: {
    position: 'fixed',
    top: '80px',
    right: '24px',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '12px 16px',
    background: 'rgba(16, 185, 129, 0.15)',
    border: '1px solid',
    borderRadius: '8px',
    zIndex: 2000,
    animation: 'slideInRight 0.3s ease-out',
    maxWidth: '400px',
  },
  icon: {
    width: '20px',
    height: '20px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '12px',
    fontWeight: '700',
    background: 'rgba(255, 255, 255, 0.1)',
  },
  message: {
    flex: 1,
    fontSize: '14px',
    color: '#e2e8f0',
  },
  closeButton: {
    background: 'none',
    border: 'none',
    color: '#64748b',
    fontSize: '18px',
    cursor: 'pointer',
    padding: '0 4px',
    lineHeight: 1,
  },
};

export default Toast;
