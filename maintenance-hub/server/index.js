import express from 'express';
import cors from 'cors';
import session from 'express-session';
import path from 'path';
import { fileURLToPath } from 'url';

import db, { initializeDatabase } from './db/database.js';
import { seedDatabase } from './db/seed.js';
import authRoutes from './routes/auth.js';
import requestRoutes from './routes/requests.js';
import quoteRoutes from './routes/quotes.js';
import approvalRoutes from './routes/approvals.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// CORS configuration
app.use(cors({
  origin: process.env.NODE_ENV === 'production'
    ? false
    : ['http://localhost:5173', 'http://127.0.0.1:5173'],
  credentials: true
}));

// Session configuration
app.use(session({
  secret: process.env.SESSION_SECRET || 'bhp-maintenance-hub-demo-secret-2026',
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge: 24 * 60 * 60 * 1000 // 24 hours
  }
}));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/requests', requestRoutes);
app.use('/api', quoteRoutes);
app.use('/api/approvals', approvalRoutes);

// Serve static files in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../client/dist')));
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../client/dist/index.html'));
  });
}

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({
    error: process.env.NODE_ENV === 'production'
      ? 'Internal server error'
      : err.message
  });
});

// Initialize and start server
async function startServer() {
  try {
    // Initialize database
    initializeDatabase();

    // Seed database with demo data
    await seedDatabase();

    app.listen(PORT, () => {
      console.log(`
╔══════════════════════════════════════════════════════════════╗
║                                                              ║
║   BHP Maintenance Hub Server                                 ║
║                                                              ║
║   Server running on http://localhost:${PORT}                   ║
║   Environment: ${(process.env.NODE_ENV || 'development').padEnd(20)}                    ║
║                                                              ║
║   Demo Credentials:                                          ║
║   - Tenant:      tenant@bhp.ae / demo123                     ║
║   - Maintenance: maintenance@bhp.ae / demo123                ║
║   - FM:          fm@bhp.ae / demo123                         ║
║   - GM:          gm@bhp.ae / demo123                         ║
║   - Accounts:    accounts@bhp.ae / demo123                   ║
║                                                              ║
╚══════════════════════════════════════════════════════════════╝
      `);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

startServer();
