import express from 'express';
import bcrypt from 'bcrypt';
import db from '../db/database.js';

const router = express.Router();

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    // Find user by email
    const user = db.prepare(`
      SELECT u.*, p.name as property_name
      FROM users u
      LEFT JOIN properties p ON u.property_id = p.id
      WHERE u.email = ?
    `).get(email);

    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Verify password
    const validPassword = await bcrypt.compare(password, user.password_hash);
    if (!validPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Create session
    const { password_hash, ...userWithoutPassword } = user;
    req.session.user = userWithoutPassword;

    res.json({
      message: 'Login successful',
      user: userWithoutPassword
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/auth/logout
router.post('/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ error: 'Could not log out' });
    }
    res.json({ message: 'Logged out successfully' });
  });
});

// GET /api/auth/me
router.get('/me', (req, res) => {
  if (!req.session || !req.session.user) {
    return res.status(401).json({ error: 'Not authenticated' });
  }
  res.json({ user: req.session.user });
});

// POST /api/auth/switch-role (Demo only - allows role switching for testing)
router.post('/switch-role', (req, res) => {
  try {
    const { userId } = req.body;

    if (!userId) {
      return res.status(400).json({ error: 'User ID is required' });
    }

    const user = db.prepare(`
      SELECT u.*, p.name as property_name
      FROM users u
      LEFT JOIN properties p ON u.property_id = p.id
      WHERE u.id = ?
    `).get(userId);

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const { password_hash, ...userWithoutPassword } = user;
    req.session.user = userWithoutPassword;

    res.json({
      message: 'Role switched successfully',
      user: userWithoutPassword
    });
  } catch (error) {
    console.error('Switch role error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/auth/users (Demo only - get all users for role switcher)
router.get('/users', (req, res) => {
  try {
    const users = db.prepare(`
      SELECT id, email, name, role, title, unit, department
      FROM users
      ORDER BY
        CASE role
          WHEN 'tenant' THEN 1
          WHEN 'maintenance' THEN 2
          WHEN 'management' THEN 3
          WHEN 'accounts' THEN 4
        END,
        name
    `).all();

    res.json({ users });
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
