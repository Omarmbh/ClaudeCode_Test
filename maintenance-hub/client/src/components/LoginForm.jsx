import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

function LoginForm() {
  const { login, error } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await login(email, password);
    } catch (err) {
      // Error handled by context
    } finally {
      setIsLoading(false);
    }
  };

  const demoUsers = [
    { email: 'tenant@bhp.ae', label: 'Tenant', desc: 'Ahmed Al-Rashid' },
    { email: 'maintenance@bhp.ae', label: 'Maintenance', desc: 'Head Engineer' },
    { email: 'fm@bhp.ae', label: 'FM', desc: 'Mohammad Aser' },
    { email: 'gm@bhp.ae', label: 'GM', desc: 'Ramzi Yacoub' },
    { email: 'accounts@bhp.ae', label: 'Accounts', desc: 'Matthew' },
  ];

  const selectDemo = (demoEmail) => {
    setEmail(demoEmail);
    setPassword('demo123');
  };

  return (
    <div style={styles.container}>
      <div style={styles.loginCard}>
        <div style={styles.header}>
          <div style={styles.logoMark}>BHP</div>
          <h1 style={styles.title}>Maintenance Hub</h1>
          <p style={styles.subtitle}>BHP Real Estate Holdings</p>
        </div>

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={styles.input}
              placeholder="Enter your email"
              required
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={styles.input}
              placeholder="Enter your password"
              required
            />
          </div>

          {error && <p style={styles.error}>{error}</p>}

          <button
            type="submit"
            style={styles.submitButton}
            disabled={isLoading}
          >
            {isLoading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div style={styles.demoSection}>
          <p style={styles.demoLabel}>Demo Quick Login</p>
          <div style={styles.demoButtons}>
            {demoUsers.map((user) => (
              <button
                key={user.email}
                type="button"
                style={styles.demoButton}
                onClick={() => selectDemo(user.email)}
              >
                <span style={styles.demoButtonLabel}>{user.label}</span>
                <span style={styles.demoButtonDesc}>{user.desc}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
    padding: '20px',
  },
  loginCard: {
    background: 'rgba(30, 41, 59, 0.8)',
    border: '1px solid rgba(148, 163, 184, 0.1)',
    borderRadius: '16px',
    padding: '40px',
    width: '100%',
    maxWidth: '420px',
    backdropFilter: 'blur(10px)',
  },
  header: {
    textAlign: 'center',
    marginBottom: '32px',
  },
  logoMark: {
    width: '56px',
    height: '56px',
    background: 'linear-gradient(135deg, #14b8a6, #3b82f6)',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: '700',
    fontSize: '16px',
    color: '#fff',
    margin: '0 auto 16px',
  },
  title: {
    fontSize: '24px',
    fontWeight: '600',
    color: '#e2e8f0',
    marginBottom: '4px',
  },
  subtitle: {
    fontSize: '14px',
    color: '#64748b',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  label: {
    fontSize: '13px',
    fontWeight: '500',
    color: '#94a3b8',
  },
  input: {
    padding: '12px 14px',
    fontSize: '14px',
    background: '#0f172a',
    border: '1px solid rgba(148, 163, 184, 0.2)',
    borderRadius: '8px',
    color: '#e2e8f0',
    outline: 'none',
    transition: 'border-color 0.2s',
  },
  error: {
    color: '#ef4444',
    fontSize: '13px',
    margin: 0,
  },
  submitButton: {
    padding: '12px',
    fontSize: '14px',
    fontWeight: '600',
    background: 'linear-gradient(135deg, #14b8a6, #0d9488)',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'transform 0.2s, box-shadow 0.2s',
    marginTop: '8px',
  },
  demoSection: {
    marginTop: '32px',
    paddingTop: '24px',
    borderTop: '1px solid rgba(148, 163, 184, 0.1)',
  },
  demoLabel: {
    fontSize: '12px',
    color: '#f59e0b',
    textAlign: 'center',
    marginBottom: '12px',
    fontWeight: '500',
    letterSpacing: '0.5px',
  },
  demoButtons: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
    justifyContent: 'center',
  },
  demoButton: {
    padding: '8px 12px',
    background: 'rgba(245, 158, 11, 0.1)',
    border: '1px solid rgba(245, 158, 11, 0.3)',
    borderRadius: '6px',
    cursor: 'pointer',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '2px',
    transition: 'background 0.2s',
  },
  demoButtonLabel: {
    fontSize: '12px',
    fontWeight: '600',
    color: '#f59e0b',
  },
  demoButtonDesc: {
    fontSize: '10px',
    color: '#94a3b8',
  },
};

export default LoginForm;
