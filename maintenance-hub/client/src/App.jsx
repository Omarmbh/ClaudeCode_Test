import React, { useState } from 'react';
import { useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import LoginForm from './components/LoginForm';
import Toast from './components/Toast';
import Footer from './components/Footer';

function App() {
  const { user, loading } = useAuth();
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  if (loading) {
    return (
      <div style={styles.loadingContainer}>
        <div style={styles.loadingContent}>
          <div style={styles.logoMark}>BHP</div>
          <p style={styles.loadingText}>Loading Maintenance Hub...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <LoginForm />;
  }

  return (
    <div style={styles.app}>
      <Navbar />
      <main style={styles.main}>
        <Dashboard showToast={showToast} />
      </main>
      <Footer />
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}

const styles = {
  app: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
  },
  main: {
    flex: 1,
    paddingTop: '64px',
    paddingBottom: '48px',
  },
  loadingContainer: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
  },
  loadingContent: {
    textAlign: 'center',
  },
  logoMark: {
    width: '64px',
    height: '64px',
    background: 'linear-gradient(135deg, #14b8a6, #3b82f6)',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: '700',
    fontSize: '18px',
    color: '#fff',
    margin: '0 auto 16px',
  },
  loadingText: {
    color: '#94a3b8',
    fontSize: '14px',
  },
};

export default App;
