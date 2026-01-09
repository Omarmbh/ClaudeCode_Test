import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import QuoteCard from './QuoteCard';
import AuditTimeline from './AuditTimeline';
import requestsApi from '../api/requests';

function RequestDetail({ request, onUpdate, showToast }) {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [approvalComments, setApprovalComments] = useState('');

  if (!request) {
    return (
      <div style={styles.empty}>
        <span style={styles.emptyIcon}>📋</span>
        <p style={styles.emptyTitle}>Select a Request</p>
        <p style={styles.emptyText}>Choose a request from the list to view details</p>
      </div>
    );
  }

  const handleAction = async (action, data = {}) => {
    setLoading(true);
    try {
      let result;
      switch (action) {
        case 'acknowledge':
          result = await requestsApi.acknowledge(request.id);
          showToast('Request acknowledged successfully');
          break;
        case 'check-amc':
          result = await requestsApi.checkAmc(request.id);
          showToast(result.amc_covered ? 'AMC coverage identified' : 'Quote collection initiated');
          break;
        case 'select-quote':
          result = await requestsApi.selectQuote(request.id, data.quoteId);
          showToast('Quote selected successfully');
          break;
        case 'approve':
          result = await requestsApi.approve(request.id, approvalComments);
          showToast('Request approved successfully');
          setApprovalComments('');
          break;
        case 'reject':
          if (!approvalComments.trim()) {
            showToast('Please provide rejection comments', 'error');
            setLoading(false);
            return;
          }
          result = await requestsApi.reject(request.id, approvalComments);
          showToast('Request rejected');
          setApprovalComments('');
          break;
        case 'request-discount':
          result = await requestsApi.requestDiscount(request.id, { comments: approvalComments });
          showToast('Discount request sent');
          setApprovalComments('');
          break;
        case 'start-work':
          result = await requestsApi.startWork(request.id);
          showToast('Work started');
          break;
        case 'complete-work':
          result = await requestsApi.completeWork(request.id);
          showToast('Work marked as complete');
          break;
        case 'verify':
          result = await requestsApi.verify(request.id);
          showToast('Work verified successfully');
          break;
        default:
          break;
      }
      onUpdate();
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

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
    };
    return badges[status] || { label: status, color: '#64748b' };
  };

  const statusBadge = getStatusBadge(request.status);
  const canAcknowledge = user.role === 'maintenance' && request.status === 'new';
  const canCheckAmc = user.role === 'maintenance' && request.status === 'acknowledged';
  const canSelectQuote = user.role === 'maintenance' && request.status === 'pending_quotes';
  const canApprove = user.role === 'management' && request.status === 'pending_approval';
  const canStartWork = request.status === 'approved';
  const canCompleteWork = request.status === 'in_progress';
  const canVerify = user.role === 'maintenance' && (request.status === 'pending_verification' || request.status === 'in_progress');

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div style={styles.headerTop}>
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
          <span
            style={{
              ...styles.priorityBadge,
              background: `${getPriorityColor(request.priority)}20`,
              color: getPriorityColor(request.priority),
              borderColor: `${getPriorityColor(request.priority)}40`,
            }}
          >
            {request.priority.toUpperCase()}
          </span>
          {request.amc_covered === 1 && (
            <span style={styles.amcBadge}>AMC Covered</span>
          )}
        </div>
        <h2 style={styles.title}>{request.title}</h2>
        <p style={styles.requestNumber}>{request.request_number}</p>
      </div>

      <div style={styles.section}>
        <h4 style={styles.sectionTitle}>Description</h4>
        <p style={styles.description}>{request.description || 'No description provided.'}</p>
      </div>

      <div style={styles.infoGrid}>
        <div style={styles.infoItem}>
          <span style={styles.infoLabel}>Tenant</span>
          <span style={styles.infoValue}>{request.tenant_name}</span>
          <span style={styles.infoSubValue}>{request.tenant_unit}</span>
        </div>
        <div style={styles.infoItem}>
          <span style={styles.infoLabel}>Property</span>
          <span style={styles.infoValue}>{request.property_name}</span>
        </div>
        <div style={styles.infoItem}>
          <span style={styles.infoLabel}>Category</span>
          <span style={styles.infoValue}>{request.category}</span>
        </div>
        {request.estimated_cost && (
          <div style={styles.infoItem}>
            <span style={styles.infoLabel}>Estimated Cost</span>
            <span style={styles.infoValueHighlight}>
              AED {request.estimated_cost.toLocaleString()}
            </span>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      {(canAcknowledge || canCheckAmc || canStartWork || canCompleteWork || canVerify) && (
        <div style={styles.actions}>
          {canAcknowledge && (
            <button
              style={styles.actionButtonPrimary}
              onClick={() => handleAction('acknowledge')}
              disabled={loading}
            >
              Acknowledge Request
            </button>
          )}
          {canCheckAmc && (
            <button
              style={styles.actionButtonPrimary}
              onClick={() => handleAction('check-amc')}
              disabled={loading}
            >
              Check AMC Coverage
            </button>
          )}
          {canStartWork && (
            <button
              style={styles.actionButtonPrimary}
              onClick={() => handleAction('start-work')}
              disabled={loading}
            >
              Start Work
            </button>
          )}
          {canCompleteWork && (
            <button
              style={styles.actionButtonPrimary}
              onClick={() => handleAction('complete-work')}
              disabled={loading}
            >
              Mark Work Complete
            </button>
          )}
          {canVerify && (
            <button
              style={styles.actionButtonPrimary}
              onClick={() => handleAction('verify')}
              disabled={loading}
            >
              Verify Work
            </button>
          )}
        </div>
      )}

      {/* Quotes Section */}
      {request.quotes && request.quotes.length > 0 && (
        <div style={styles.section}>
          <h4 style={styles.sectionTitle}>
            Quotes ({request.quotes.length})
            {canSelectQuote && <span style={styles.hint}> - Select one to proceed</span>}
          </h4>
          <div style={styles.quotesList}>
            {request.quotes.map((quote) => (
              <QuoteCard
                key={quote.id}
                quote={quote}
                isSelected={quote.id === request.selected_quote_id}
                canSelect={canSelectQuote}
                onSelect={() => handleAction('select-quote', { quoteId: quote.id })}
              />
            ))}
          </div>
        </div>
      )}

      {/* Approval Section */}
      {canApprove && (
        <div style={styles.approvalSection}>
          <h4 style={styles.sectionTitle}>Approval Required</h4>
          <div style={styles.approvalInfo}>
            <p style={styles.approvalAmount}>
              Amount: <strong>AED {request.estimated_cost?.toLocaleString()}</strong>
            </p>
            <p style={styles.approvalVendor}>
              Vendor: {request.quotes?.find(q => q.id === request.selected_quote_id)?.vendor_name}
            </p>
          </div>
          <textarea
            style={styles.commentsInput}
            placeholder="Add comments (required for rejection)"
            value={approvalComments}
            onChange={(e) => setApprovalComments(e.target.value)}
          />
          <div style={styles.approvalButtons}>
            <button
              style={styles.approveButton}
              onClick={() => handleAction('approve')}
              disabled={loading}
            >
              Approve
            </button>
            <button
              style={styles.discountButton}
              onClick={() => handleAction('request-discount')}
              disabled={loading}
            >
              Request Discount
            </button>
            <button
              style={styles.rejectButton}
              onClick={() => handleAction('reject')}
              disabled={loading}
            >
              Reject
            </button>
          </div>
        </div>
      )}

      {/* Audit Timeline */}
      {request.audit_logs && request.audit_logs.length > 0 && (
        <div style={styles.section}>
          <h4 style={styles.sectionTitle}>Audit Trail</h4>
          <AuditTimeline logs={request.audit_logs} />
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    background: 'rgba(30, 41, 59, 0.6)',
    border: '1px solid rgba(148, 163, 184, 0.1)',
    borderRadius: '12px',
    padding: '24px',
    height: 'fit-content',
    maxHeight: 'calc(100vh - 160px)',
    overflowY: 'auto',
  },
  empty: {
    background: 'rgba(30, 41, 59, 0.6)',
    border: '1px solid rgba(148, 163, 184, 0.1)',
    borderRadius: '12px',
    padding: '48px 24px',
    textAlign: 'center',
  },
  emptyIcon: {
    fontSize: '48px',
    marginBottom: '16px',
    display: 'block',
  },
  emptyTitle: {
    fontSize: '18px',
    fontWeight: '600',
    color: '#e2e8f0',
    marginBottom: '8px',
  },
  emptyText: {
    fontSize: '14px',
    color: '#64748b',
  },
  header: {
    marginBottom: '24px',
  },
  headerTop: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '12px',
    flexWrap: 'wrap',
  },
  statusBadge: {
    padding: '4px 10px',
    fontSize: '11px',
    fontWeight: '600',
    borderRadius: '4px',
    border: '1px solid',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  priorityBadge: {
    padding: '4px 10px',
    fontSize: '11px',
    fontWeight: '600',
    borderRadius: '4px',
    border: '1px solid',
    letterSpacing: '0.5px',
  },
  amcBadge: {
    padding: '4px 10px',
    fontSize: '11px',
    fontWeight: '600',
    background: 'rgba(139, 92, 246, 0.15)',
    color: '#8b5cf6',
    border: '1px solid rgba(139, 92, 246, 0.3)',
    borderRadius: '4px',
  },
  title: {
    fontSize: '20px',
    fontWeight: '600',
    color: '#e2e8f0',
    marginBottom: '4px',
  },
  requestNumber: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: '13px',
    color: '#64748b',
  },
  section: {
    marginBottom: '24px',
  },
  sectionTitle: {
    fontSize: '13px',
    fontWeight: '600',
    color: '#94a3b8',
    marginBottom: '12px',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  hint: {
    fontWeight: '400',
    textTransform: 'none',
    color: '#64748b',
    letterSpacing: '0',
  },
  description: {
    fontSize: '14px',
    color: '#94a3b8',
    lineHeight: '1.6',
  },
  infoGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '16px',
    marginBottom: '24px',
  },
  infoItem: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  infoLabel: {
    fontSize: '11px',
    fontWeight: '500',
    color: '#64748b',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  infoValue: {
    fontSize: '14px',
    color: '#e2e8f0',
    fontWeight: '500',
  },
  infoSubValue: {
    fontSize: '12px',
    color: '#64748b',
  },
  infoValueHighlight: {
    fontSize: '16px',
    color: '#14b8a6',
    fontWeight: '600',
    fontFamily: "'JetBrains Mono', monospace",
  },
  actions: {
    display: 'flex',
    gap: '12px',
    marginBottom: '24px',
  },
  actionButtonPrimary: {
    padding: '10px 20px',
    fontSize: '13px',
    fontWeight: '600',
    background: 'linear-gradient(135deg, #14b8a6, #0d9488)',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'all 0.2s',
  },
  quotesList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  approvalSection: {
    background: 'rgba(245, 158, 11, 0.05)',
    border: '1px solid rgba(245, 158, 11, 0.2)',
    borderRadius: '8px',
    padding: '20px',
    marginBottom: '24px',
  },
  approvalInfo: {
    marginBottom: '16px',
  },
  approvalAmount: {
    fontSize: '16px',
    color: '#e2e8f0',
    marginBottom: '4px',
  },
  approvalVendor: {
    fontSize: '14px',
    color: '#94a3b8',
  },
  commentsInput: {
    width: '100%',
    minHeight: '80px',
    padding: '12px',
    fontSize: '14px',
    background: '#0f172a',
    border: '1px solid rgba(148, 163, 184, 0.2)',
    borderRadius: '8px',
    color: '#e2e8f0',
    resize: 'vertical',
    marginBottom: '16px',
  },
  approvalButtons: {
    display: 'flex',
    gap: '12px',
  },
  approveButton: {
    flex: 1,
    padding: '10px 16px',
    fontSize: '13px',
    fontWeight: '600',
    background: '#10b981',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
  },
  discountButton: {
    flex: 1,
    padding: '10px 16px',
    fontSize: '13px',
    fontWeight: '600',
    background: '#f59e0b',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
  },
  rejectButton: {
    flex: 1,
    padding: '10px 16px',
    fontSize: '13px',
    fontWeight: '600',
    background: '#ef4444',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
  },
};

export default RequestDetail;
