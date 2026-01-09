import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import requestsApi from '../api/requests';

function NewRequestModal({ isOpen, onClose, onSuccess }) {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'General',
    priority: 'medium',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const categories = ['HVAC', 'Plumbing', 'Electrical', 'Elevator', 'General', 'Security', 'Fire Safety'];

  const priorities = [
    { value: 'critical', label: 'Critical', sla: '1 hour', color: '#ef4444' },
    { value: 'high', label: 'High', sla: '4 hours', color: '#f97316' },
    { value: 'medium', label: 'Medium', sla: '24 hours', color: '#f59e0b' },
    { value: 'low', label: 'Low', sla: '48 hours', color: '#22c55e' },
  ];

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      setError('Please enter a subject');
      return;
    }

    setLoading(true);
    try {
      await requestsApi.create(formData);
      onSuccess();
      setFormData({
        title: '',
        description: '',
        category: 'General',
        priority: 'medium',
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div style={styles.header}>
          <h2 style={styles.title}>New Maintenance Request</h2>
          <button style={styles.closeButton} onClick={onClose}>
            ×
          </button>
        </div>

        <div style={styles.userInfo}>
          <span style={styles.userLabel}>Submitting as:</span>
          <span style={styles.userName}>{user.name}</span>
          <span style={styles.userUnit}>{user.unit}</span>
        </div>

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.field}>
            <label style={styles.label}>Category</label>
            <select
              style={styles.select}
              value={formData.category}
              onChange={(e) => handleChange('category', e.target.value)}
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Priority</label>
            <div style={styles.priorityButtons}>
              {priorities.map((p) => (
                <button
                  key={p.value}
                  type="button"
                  style={{
                    ...styles.priorityButton,
                    ...(formData.priority === p.value ? {
                      background: `${p.color}20`,
                      borderColor: p.color,
                      color: p.color,
                    } : {}),
                  }}
                  onClick={() => handleChange('priority', p.value)}
                >
                  <span style={styles.priorityLabel}>{p.label}</span>
                  <span style={styles.prioritySla}>{p.sla} SLA</span>
                </button>
              ))}
            </div>
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Subject</label>
            <input
              type="text"
              style={styles.input}
              placeholder="Brief description of the issue"
              value={formData.title}
              onChange={(e) => handleChange('title', e.target.value)}
            />
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Description (Optional)</label>
            <textarea
              style={styles.textarea}
              placeholder="Provide additional details about the maintenance issue..."
              value={formData.description}
              onChange={(e) => handleChange('description', e.target.value)}
              rows={4}
            />
          </div>

          {error && <p style={styles.error}>{error}</p>}

          <div style={styles.actions}>
            <button
              type="button"
              style={styles.cancelButton}
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              type="submit"
              style={styles.submitButton}
              disabled={loading}
            >
              {loading ? 'Submitting...' : 'Submit Request'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(0, 0, 0, 0.7)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2000,
    padding: '20px',
  },
  modal: {
    background: '#1e293b',
    border: '1px solid rgba(148, 163, 184, 0.15)',
    borderRadius: '16px',
    width: '100%',
    maxWidth: '520px',
    maxHeight: '90vh',
    overflow: 'auto',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '20px 24px',
    borderBottom: '1px solid rgba(148, 163, 184, 0.1)',
  },
  title: {
    fontSize: '18px',
    fontWeight: '600',
    color: '#e2e8f0',
  },
  closeButton: {
    width: '32px',
    height: '32px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'transparent',
    border: 'none',
    color: '#64748b',
    fontSize: '24px',
    cursor: 'pointer',
    borderRadius: '6px',
    transition: 'all 0.2s',
  },
  userInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '12px 24px',
    background: 'rgba(20, 184, 166, 0.05)',
    borderBottom: '1px solid rgba(148, 163, 184, 0.1)',
    flexWrap: 'wrap',
  },
  userLabel: {
    fontSize: '12px',
    color: '#64748b',
  },
  userName: {
    fontSize: '13px',
    fontWeight: '600',
    color: '#14b8a6',
  },
  userUnit: {
    fontSize: '12px',
    color: '#94a3b8',
    padding: '2px 8px',
    background: 'rgba(148, 163, 184, 0.1)',
    borderRadius: '4px',
  },
  form: {
    padding: '24px',
  },
  field: {
    marginBottom: '20px',
  },
  label: {
    display: 'block',
    fontSize: '13px',
    fontWeight: '500',
    color: '#94a3b8',
    marginBottom: '8px',
  },
  select: {
    width: '100%',
    padding: '10px 14px',
    fontSize: '14px',
    background: '#0f172a',
    border: '1px solid rgba(148, 163, 184, 0.2)',
    borderRadius: '8px',
    color: '#e2e8f0',
    cursor: 'pointer',
  },
  priorityButtons: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '8px',
  },
  priorityButton: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '2px',
    padding: '12px 8px',
    background: 'rgba(15, 23, 42, 0.5)',
    border: '1px solid rgba(148, 163, 184, 0.2)',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'all 0.2s',
    color: '#94a3b8',
  },
  priorityLabel: {
    fontSize: '12px',
    fontWeight: '600',
  },
  prioritySla: {
    fontSize: '10px',
    opacity: 0.7,
  },
  input: {
    width: '100%',
    padding: '10px 14px',
    fontSize: '14px',
    background: '#0f172a',
    border: '1px solid rgba(148, 163, 184, 0.2)',
    borderRadius: '8px',
    color: '#e2e8f0',
  },
  textarea: {
    width: '100%',
    padding: '10px 14px',
    fontSize: '14px',
    background: '#0f172a',
    border: '1px solid rgba(148, 163, 184, 0.2)',
    borderRadius: '8px',
    color: '#e2e8f0',
    resize: 'vertical',
    minHeight: '100px',
  },
  error: {
    color: '#ef4444',
    fontSize: '13px',
    marginBottom: '16px',
  },
  actions: {
    display: 'flex',
    gap: '12px',
    marginTop: '8px',
  },
  cancelButton: {
    flex: 1,
    padding: '12px',
    fontSize: '14px',
    fontWeight: '500',
    background: 'transparent',
    border: '1px solid rgba(148, 163, 184, 0.2)',
    borderRadius: '8px',
    color: '#94a3b8',
    cursor: 'pointer',
    transition: 'all 0.2s',
  },
  submitButton: {
    flex: 1,
    padding: '12px',
    fontSize: '14px',
    fontWeight: '600',
    background: 'linear-gradient(135deg, #14b8a6, #0d9488)',
    border: 'none',
    borderRadius: '8px',
    color: '#fff',
    cursor: 'pointer',
    transition: 'all 0.2s',
  },
};

export default NewRequestModal;
