import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import MetricCard from '../components/MetricCard';
import RequestList from '../components/RequestList';
import RequestDetail from '../components/RequestDetail';
import NewRequestModal from '../components/NewRequestModal';
import requestsApi from '../api/requests';

function Dashboard({ showToast }) {
  const { user } = useAuth();
  const [requests, setRequests] = useState([]);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [stats, setStats] = useState({});
  const [filter, setFilter] = useState('all');
  const [showNewModal, setShowNewModal] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, [user]);

  const fetchData = async () => {
    try {
      const [requestsRes, statsRes] = await Promise.all([
        requestsApi.getAll(),
        requestsApi.getStats(),
      ]);
      setRequests(requestsRes.requests);
      setStats(statsRes.stats);

      // If a request is selected, refresh its details
      if (selectedRequest) {
        const updated = await requestsApi.getById(selectedRequest.id);
        setSelectedRequest(updated.request);
      }
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleSelectRequest = async (request) => {
    try {
      const data = await requestsApi.getById(request.id);
      setSelectedRequest(data.request);
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleNewRequestSuccess = () => {
    setShowNewModal(false);
    fetchData();
    showToast('Request submitted successfully');
  };

  const getQuickActions = () => {
    const actions = [];

    if (user.role === 'tenant') {
      actions.push({
        label: 'Submit New Request',
        icon: '➕',
        color: '#14b8a6',
        onClick: () => setShowNewModal(true),
      });
    }

    if (user.role === 'maintenance') {
      const pendingQuotes = requests.filter(r => r.status === 'pending_quotes').length;
      const pendingVerify = requests.filter(r => r.status === 'pending_verification').length;

      if (pendingQuotes > 0) {
        actions.push({
          label: `Awaiting Quote Selection (${pendingQuotes})`,
          icon: '📋',
          color: '#8b5cf6',
          onClick: () => setFilter('pending'),
        });
      }
      if (pendingVerify > 0) {
        actions.push({
          label: `Pending Verification (${pendingVerify})`,
          icon: '✓',
          color: '#f59e0b',
          onClick: () => setFilter('pending'),
        });
      }
    }

    if (user.role === 'management') {
      const pendingApproval = requests.filter(r => r.status === 'pending_approval').length;
      if (pendingApproval > 0) {
        actions.push({
          label: `Pending Your Approval (${pendingApproval})`,
          icon: '✍️',
          color: '#f59e0b',
          onClick: () => setFilter('pending'),
        });
      }
    }

    if (user.role === 'accounts') {
      const completed = requests.filter(r => r.status === 'completed').length;
      if (completed > 0) {
        actions.push({
          label: `Process Payments (${completed})`,
          icon: '💳',
          color: '#22c55e',
          onClick: () => setFilter('completed'),
        });
      }
    }

    return actions;
  };

  const quickActions = getQuickActions();

  if (loading) {
    return (
      <div style={styles.loading}>
        <p>Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      {/* Metrics Row */}
      <div style={styles.metricsGrid}>
        <MetricCard
          icon="📋"
          label="Open Requests"
          value={stats.open || 0}
          color="#3b82f6"
        />
        <MetricCard
          icon="🔴"
          label="Critical"
          value={stats.critical || 0}
          color="#ef4444"
        />
        <MetricCard
          icon="✓"
          label="SLA Compliance"
          value={`${stats.sla_compliance || 100}%`}
          color={stats.sla_compliance >= 80 ? '#22c55e' : stats.sla_compliance >= 60 ? '#f59e0b' : '#ef4444'}
        />
        <MetricCard
          icon="⏳"
          label="Pending Approvals"
          value={stats.pending_approval || 0}
          color="#f59e0b"
        />
      </div>

      {/* Quick Actions */}
      {quickActions.length > 0 && (
        <div style={styles.quickActionsSection}>
          <h3 style={styles.sectionTitle}>Quick Actions</h3>
          <div style={styles.quickActions}>
            {quickActions.map((action, index) => (
              <button
                key={index}
                style={{
                  ...styles.quickActionButton,
                  borderColor: `${action.color}40`,
                  background: `${action.color}10`,
                }}
                onClick={action.onClick}
              >
                <span style={styles.quickActionIcon}>{action.icon}</span>
                <span style={{ ...styles.quickActionLabel, color: action.color }}>
                  {action.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Main Content */}
      <div style={styles.mainContent}>
        <div style={styles.listContainer}>
          <RequestList
            requests={requests}
            selectedId={selectedRequest?.id}
            onSelect={handleSelectRequest}
            filter={filter}
            onFilterChange={setFilter}
          />
        </div>
        <div style={styles.detailContainer}>
          <RequestDetail
            request={selectedRequest}
            onUpdate={fetchData}
            showToast={showToast}
          />
        </div>
      </div>

      {/* New Request Modal */}
      <NewRequestModal
        isOpen={showNewModal}
        onClose={() => setShowNewModal(false)}
        onSuccess={handleNewRequestSuccess}
      />
    </div>
  );
}

const styles = {
  container: {
    padding: '24px',
    maxWidth: '1400px',
    margin: '0 auto',
  },
  loading: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: '200px',
    color: '#64748b',
  },
  metricsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '16px',
    marginBottom: '24px',
  },
  quickActionsSection: {
    marginBottom: '24px',
  },
  sectionTitle: {
    fontSize: '13px',
    fontWeight: '600',
    color: '#64748b',
    marginBottom: '12px',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  quickActions: {
    display: 'flex',
    gap: '12px',
    flexWrap: 'wrap',
  },
  quickActionButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '12px 20px',
    border: '1px solid',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'all 0.2s',
  },
  quickActionIcon: {
    fontSize: '16px',
  },
  quickActionLabel: {
    fontSize: '14px',
    fontWeight: '600',
  },
  mainContent: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '24px',
    alignItems: 'start',
  },
  listContainer: {
    minWidth: 0,
  },
  detailContainer: {
    minWidth: 0,
  },
};

// Responsive styles
if (typeof window !== 'undefined' && window.innerWidth < 1024) {
  styles.metricsGrid.gridTemplateColumns = 'repeat(2, 1fr)';
  styles.mainContent.gridTemplateColumns = '1fr';
}

export default Dashboard;
