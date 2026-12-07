/**
 * CareerPath - Authentication Controller
 * Registration, Login, Profile & JWT Token Lifecycle
 */

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { query, getMemoryStore, isUsingFallback } = require('../config/database');
require('dotenv').config();

const JWT_SECRET = process.env.JWT_SECRET || 'careerpath_super_secret_jwt_key_2026_production_grade';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';

/**
 * Register a new user
 */
async function register(req, res, next) {
  try {
    const {
      full_name,
      email,
      password,
      role = 'STUDENT',
      phone = '',
      current_qualification_id = null,
      current_specialization_id = null,
      experience_level = 'Fresher',
      location = ''
    } = req.body;

    // Check existing email
    const existing = await query('SELECT id FROM users WHERE email = ?', [email.toLowerCase().trim()]);
    if (existing && existing.length > 0) {
      return res.status(409).json({
        success: false,
        message: 'An account with this email already exists. Please log in.'
      });
    }

    // Hash password with bcrypt
    const salt = await bcrypt.genSalt(10);
    const password_hash = await bcrypt.hash(password, salt);

    let newUserId;
    if (isUsingFallback()) {
      const store = getMemoryStore();
      newUserId = (store.users.length ? Math.max(...store.users.map(u => u.id)) : 0) + 1;
      const newUser = {
        id: newUserId,
        full_name: full_name.trim(),
        email: email.toLowerCase().trim(),
        password_hash,
        role: role.toUpperCase(),
        phone,
        current_qualification_id: current_qualification_id ? parseInt(current_qualification_id, 10) : null,
        current_specialization_id: current_specialization_id ? parseInt(current_specialization_id, 10) : null,
        experience_level,
        target_career_id: null,
        bio: '',
        location,
        is_active: 1,
        created_at: new Date().toISOString()
      };
      store.users.push(newUser);
    } else {
      const result = await query(
        `INSERT INTO users (full_name, email, password_hash, role, phone, current_qualification_id, current_specialization_id, experience_level, location)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [full_name.trim(), email.toLowerCase().trim(), password_hash, role.toUpperCase(), phone, current_qualification_id, current_specialization_id, experience_level, location]
      );
      newUserId = result.insertId;
    }

    // Sign JWT
    const token = jwt.sign(
      { id: newUserId, email: email.toLowerCase().trim(), role: role.toUpperCase(), full_name },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    );

    res.status(201).json({
      success: true,
      message: 'Account registered successfully.',
      token,
      user: {
        id: newUserId,
        full_name,
        email: email.toLowerCase().trim(),
        role: role.toUpperCase(),
        experience_level,
        current_qualification_id,
        current_specialization_id,
        location
      }
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Login existing user
 */
async function login(req, res, next) {
  try {
    const { email, password } = req.body;

    const users = await query('SELECT * FROM users WHERE email = ?', [email.toLowerCase().trim()]);
    if (!users || users.length === 0) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password credentials.'
      });
    }

    const user = users[0];
    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password credentials.'
      });
    }

    // Sign JWT
    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role, full_name: user.full_name },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    );

    res.json({
      success: true,
      message: 'Authentication successful.',
      token,
      user: {
        id: user.id,
        full_name: user.full_name,
        email: user.email,
        role: user.role,
        current_qualification_id: user.current_qualification_id,
        current_specialization_id: user.current_specialization_id,
        experience_level: user.experience_level,
        target_career_id: user.target_career_id,
        location: user.location,
        bio: user.bio
      }
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Get currently authenticated user profile
 */
async function getCurrentUser(req, res, next) {
  try {
    const users = await query('SELECT id, full_name, email, role, phone, current_qualification_id, current_specialization_id, experience_level, target_career_id, bio, location, created_at FROM users WHERE id = ?', [req.user.id]);
    if (!users || users.length === 0) {
      return res.status(404).json({ success: false, message: 'User profile not found.' });
    }

    const user = users[0];
    
    // Get stats for student dashboard
    const store = getMemoryStore();
    const savedJobsCount = (store.saved_jobs || []).filter(s => s.user_id === user.id).length;
    const applicationsCount = (store.applications || []).filter(a => a.user_id === user.id).length;

    res.json({
      success: true,
      user: {
        ...user,
        stats: {
          saved_jobs: savedJobsCount,
          applications: applicationsCount,
          roadmap_progress: 35 // Demo default percentage
        }
      }
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Logout
 */
function logout(req, res) {
  res.json({
    success: true,
    message: 'Logged out successfully.'
  });
}

module.exports = {
  register,
  login,
  getCurrentUser,
  logout
};
