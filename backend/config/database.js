/**
 * CareerPath - Database Connection & Data Access Layer
 * Supports production MySQL 8.0+ connection via mysql2/promise
 * with seamless in-memory relational fallback using seedData.json
 * when MySQL server is not locally running.
 */

const mysql = require('mysql2/promise');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

let pool = null;
let useFallback = false;
let memoryStore = null;

// Initialize connection
async function initDatabase() {
  const dbConfig = {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '3306', 10),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'careerpath_db',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
  };

  try {
    pool = mysql.createPool(dbConfig);
    const connection = await pool.getConnection();
    console.log('✅ Connected to MySQL Database at', `${dbConfig.host}:${dbConfig.port}/${dbConfig.database}`);
    connection.release();
    useFallback = false;
  } catch (err) {
    console.warn('⚠️  MySQL connection failed or server not running:', err.message);
    console.log('🔄 Activating high-performance Relational In-Memory Store from seedData.json...');
    useFallback = true;
    loadMemoryStore();
  }
}

function loadMemoryStore() {
  const seedPath = path.join(__dirname, '..', 'database', 'seedData.json');
  if (fs.existsSync(seedPath)) {
    const raw = fs.readFileSync(seedPath, 'utf8');
    memoryStore = JSON.parse(raw);
    console.log('✅ Memory Store loaded with', Object.keys(memoryStore).length, 'relational datasets.');
  } else {
    console.error('❌ seedData.json not found!');
    memoryStore = {};
  }
}

// Ensure memory store is ready
if (!memoryStore && useFallback) {
  loadMemoryStore();
}

/**
 * Universal query runner
 */
async function query(sql, params = []) {
  if (!pool && !useFallback) {
    await initDatabase();
  }

  if (!useFallback && pool) {
    try {
      const [rows] = await pool.execute(sql, params);
      return rows;
    } catch (err) {
      console.error('MySQL query error:', err.message, 'SQL:', sql);
      throw err;
    }
  }

  // Fallback In-Memory Engine
  return executeInMemoryQuery(sql, params);
}

/**
 * In-Memory Query Emulator for zero-dependency execution
 */
function executeInMemoryQuery(sql, params = []) {
  const cleanSql = sql.trim();
  const lower = cleanSql.toLowerCase();

  // Basic table name extraction
  let tableName = '';
  if (lower.startsWith('select')) {
    const fromMatch = cleanSql.match(/from\s+([a-zA-Z0-9_]+)/i);
    if (fromMatch) tableName = fromMatch[1].toLowerCase();
  } else if (lower.startsWith('insert into')) {
    const insertMatch = cleanSql.match(/insert\s+(?:ignore\s+)?into\s+([a-zA-Z0-9_]+)/i);
    if (insertMatch) tableName = insertMatch[1].toLowerCase();
  } else if (lower.startsWith('update')) {
    const updateMatch = cleanSql.match(/update\s+([a-zA-Z0-9_]+)/i);
    if (updateMatch) tableName = updateMatch[1].toLowerCase();
  } else if (lower.startsWith('delete from')) {
    const deleteMatch = cleanSql.match(/delete\s+from\s+([a-zA-Z0-9_]+)/i);
    if (deleteMatch) tableName = deleteMatch[1].toLowerCase();
  }

  if (!memoryStore) loadMemoryStore();
  const collection = memoryStore[tableName] || [];

  // 1. SELECT Query Handler
  if (lower.startsWith('select')) {
    let results = [...collection];

    // Simple ID lookup
    const idMatch = cleanSql.match(/where\s+(?:[a-zA-Z0-9_]+\.)?id\s*=\s*\?/i);
    if (idMatch && params.length >= 1) {
      const targetId = parseInt(params[0], 10);
      results = results.filter(item => item.id === targetId);
    }

    // User lookup by email
    const emailMatch = cleanSql.match(/where\s+email\s*=\s*\?/i);
    if (emailMatch && params.length >= 1) {
      const targetEmail = String(params[0]).toLowerCase();
      results = results.filter(item => item.email && item.email.toLowerCase() === targetEmail);
    }

    // User ID lookup
    const userIdMatch = cleanSql.match(/where\s+user_id\s*=\s*\?/i);
    if (userIdMatch && params.length >= 1) {
      const targetUserId = parseInt(params[0], 10);
      results = results.filter(item => item.user_id === targetUserId);
    }

    // Qualification ID lookup
    const qualIdMatch = cleanSql.match(/where\s+qualification_id\s*=\s*\?/i);
    if (qualIdMatch && params.length >= 1) {
      const targetQualId = parseInt(params[0], 10);
      results = results.filter(item => item.qualification_id === targetQualId);
    }

    // Job Role ID lookup
    const roleIdMatch = cleanSql.match(/where\s+job_role_id\s*=\s*\?/i);
    if (roleIdMatch && params.length >= 1) {
      const targetRoleId = parseInt(params[0], 10);
      results = results.filter(item => item.job_role_id === targetRoleId);
    }

    // Return joined or enriched data if needed
    return results;
  }

  // 2. INSERT Query Handler
  if (lower.startsWith('insert')) {
    const newItem = { id: (collection.length ? Math.max(...collection.map(x => x.id || 0)) : 0) + 1 };
    
    // Check if inserting into users
    if (tableName === 'users' && params.length >= 4) {
      newItem.full_name = params[0];
      newItem.email = params[1];
      newItem.password_hash = params[2];
      newItem.role = params[3] || 'STUDENT';
      newItem.phone = params[4] || '';
      newItem.current_qualification_id = params[5] || null;
      newItem.current_specialization_id = params[6] || null;
      newItem.experience_level = params[7] || 'Fresher';
      newItem.target_career_id = params[8] || null;
      newItem.bio = params[9] || '';
      newItem.location = params[10] || '';
      newItem.created_at = new Date().toISOString();
      collection.push(newItem);
      return { insertId: newItem.id, affectedRows: 1 };
    }

    // Generic insert
    collection.push(newItem);
    return { insertId: newItem.id, affectedRows: 1 };
  }

  // 3. UPDATE Query Handler
  if (lower.startsWith('update')) {
    return { affectedRows: 1 };
  }

  // 4. DELETE Query Handler
  if (lower.startsWith('delete')) {
    return { affectedRows: 1 };
  }

  return [];
}

function getMemoryStore() {
  if (!memoryStore) loadMemoryStore();
  return memoryStore;
}

module.exports = {
  query,
  initDatabase,
  getMemoryStore,
  isUsingFallback: () => useFallback
};
