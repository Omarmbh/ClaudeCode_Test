import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

function Navbar() {
  const { user, users, logout, switchUser } = useAuth();
  const [showRoleSwitcher, setShowRoleSwitcher] = useState(false);

  const handleSwitchUser = async (userId) => {
    try {
      await switchUser(userId);
      setShowRoleSwitcher(false);
    } catch (err) {
      console.error('Failed to switch user:', err);
    }
  };

  const getRoleColor = (role) => {
    const colors = {
      tenant: '#f43f5e',
      maintenance: '#64748b',
      management: '#3b82f6',
      accounts: '#8b5cf6',
    };
    return colors[role] || '#64748b';
  };

  const getRoleLabel = (role) => {
    const labels = {
      tenant: 'Tenant',
      maintenance: 'Maintenance',
      management: 'Management',
      accounts: 'Accounts',
    };
    return labels[role] || role;
  };

  return (
    <nav style={styles.navbar}>
      <div style={styles.left}>
        <div style={styles.logo}>
          <div style={styles.logoMark}>BHP</div>
          <span style={styles.logoText}>Maintenance Hub</span>
        </div>
      </div>

      <div style={styles.right}>
        {/* Role Switcher (Demo Mode) */}
        <div style={styles.roleSwitcherContainer}>
          <button
            style={styles.roleSwitcherButton}
            onClick={() => setShowRoleSwitcher(!showRoleSwitcher)}
          >
            <span style={styles.demoLabel}>DEMO</span>
            <span style={styles.currentRole}>{getRoleLabel(user.role)}</span>
            <span style={styles.dropdownArrow}>▼</span>
          </button>

          {showRoleSwitcher && (
            <div style={styles.roleSwitcherDropdown}>
              <div style={styles.dropdownHeader}>Switch Role</div>
              {users.map((u) => (
                <button
                  key={u.id}
                  style={{
                    ...styles.roleOption,
                    ...(u.id === user.id ? styles.roleOptionActive : {}),
                  }}
                  onClick={() => handleSwitchUser(u.id)}
                >
                  <span
                    style={{
                      ...styles.roleIndicator,
                      background: getRoleColor(u.role),
                    }}
                  />
                  <div style={styles.roleInfo}>
                    <span style={styles.roleName}>{u.name}</span>
                    <span style={styles.roleTitle}>
                      {u.title || u.unit || getRoleLabel(u.role)}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* User Info */}
        <div style={styles.userInfo}>
          <span style={styles.userName}>{user.name}</span>
          <span style={styles.userRole}>
            {user.title || user.unit || user.department}
          </span>
        </div>

        {/* Logout Button */}
        <button style={styles.logoutButton} onClick={logout}>
          Logout
        </button>
      </div>
    </nav>
  );
}

const styles = {
  navbar: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    height: '64px',
    background: 'rgba(15, 23, 42, 0.95)',
    borderBottom: '1px solid rgba(148, 163, 184, 0.1)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 24px',
    zIndex: 1000,
    backdropFilter: 'blur(10px)',
  },
  left: {
    display: 'flex',
    alignItems: 'center',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  logoMark: {
    width: '36px',
    height: '36px',
    background: 'linear-gradient(135deg, #14b8a6, #3b82f6)',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: '700',
    fontSize: '11px',
    color: '#fff',
  },
  logoText: {
    fontWeight: '600',
    fontSize: '16px',
    color: '#e2e8f0',
  },
  right: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
  },
  roleSwitcherContainer: {
    position: 'relative',
  },
  roleSwitcherButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '6px 12px',
    background: 'rgba(245, 158, 11, 0.1)',
    border: '1px solid rgba(245, 158, 11, 0.3)',
    borderRadius: '6px',
    cursor: 'pointer',
    color: '#f59e0b',
  },
  demoLabel: {
    fontSize: '10px',
    fontWeight: '700',
    letterSpacing: '1px',
  },
  currentRole: {
    fontSize: '13px',
    fontWeight: '500',
  },
  dropdownArrow: {
    fontSize: '8px',
    marginLeft: '4px',
  },
  roleSwitcherDropdown: {
    position: 'absolute',
    top: '100%',
    right: 0,
    marginTop: '8px',
    background: '#1e293b',
    border: '1px solid rgba(148, 163, 184, 0.15)',
    borderRadius: '8px',
    padding: '8px',
    minWidth: '220px',
    boxShadow: '0 10px 40px rgba(0, 0, 0, 0.4)',
    zIndex: 1001,
  },
  dropdownHeader: {
    fontSize: '11px',
    fontWeight: '600',
    color: '#64748b',
    padding: '4px 8px 8px',
    borderBottom: '1px solid rgba(148, 163, 184, 0.1)',
    marginBottom: '4px',
    letterSpacing: '0.5px',
  },
  roleOption: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    width: '100%',
    padding: '8px',
    background: 'transparent',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    textAlign: 'left',
    transition: 'background 0.2s',
  },
  roleOptionActive: {
    background: 'rgba(20, 184, 166, 0.1)',
  },
  roleIndicator: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    flexShrink: 0,
  },
  roleInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
  },
  roleName: {
    fontSize: '13px',
    fontWeight: '500',
    color: '#e2e8f0',
  },
  roleTitle: {
    fontSize: '11px',
    color: '#64748b',
  },
  userInfo: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    gap: '2px',
  },
  userName: {
    fontSize: '14px',
    fontWeight: '500',
    color: '#e2e8f0',
  },
  userRole: {
    fontSize: '11px',
    color: '#64748b',
  },
  logoutButton: {
    padding: '6px 12px',
    fontSize: '13px',
    fontWeight: '500',
    background: 'transparent',
    border: '1px solid rgba(148, 163, 184, 0.2)',
    borderRadius: '6px',
    color: '#94a3b8',
    cursor: 'pointer',
    transition: 'all 0.2s',
  },
};

export default Navbar;
