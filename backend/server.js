/**
 * CareerPath - Production Full-Stack Web Application Server
 * Tagline: "Your Qualification Is Not Your Limitation"
 * Architecture: RESTful Express + Relational MySQL (with seamless in-memory fallback)
 */

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const path = require('path');
require('dotenv').config();

const { initDatabase } = require('./config/database');
const { errorHandler } = require('./middleware/errorHandler');

// Route imports
const authRoutes = require('./routes/authRoutes');
const qualificationRoutes = require('./routes/qualificationRoutes');
const careerRoutes = require('./routes/careerRoutes');
const companyRoutes = require('./routes/companyRoutes');
const jobRoutes = require('./routes/jobRoutes');
const skillRoutes = require('./routes/skillRoutes');
const applicationRoutes = require('./routes/applicationRoutes');
const roadmapRoutes = require('./routes/roadmapRoutes');
const resumeRoutes = require('./routes/resumeRoutes');
const quizRoutes = require('./routes/quizRoutes');
const opportunityRoutes = require('./routes/opportunityRoutes');
const adminRoutes = require('./routes/adminRoutes');
const searchRoutes = require('./routes/searchRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Security Middleware
app.use(helmet({
  contentSecurityPolicy: false // Allow inline scripts and external CDN assets (FontAwesome, Chart.js)
}));

app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Rate limiting for API stability
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 500, // limit each IP to 500 requests per windowMs
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many requests from this IP, please try again later.' }
});

app.use('/api', apiLimiter);

// Body parsing
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Serve frontend static assets
const frontendPath = path.join(__dirname, '..', 'frontend');
app.use(express.static(frontendPath));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/qualifications', qualificationRoutes);
app.use('/api/specializations', qualificationRoutes);
app.use('/api/careers', careerRoutes);
app.use('/api/companies', companyRoutes);
app.use('/api/jobs', jobRoutes);
app.use('/api/skills', skillRoutes);
app.use('/api/applications', applicationRoutes);
app.use('/api/roadmaps', roadmapRoutes);
app.use('/api/resumes', resumeRoutes);
app.use('/api/quiz', quizRoutes);
app.use('/api/opportunities', opportunityRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/search', searchRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ONLINE',
    project: 'CareerPath',
    tagline: 'Your Qualification Is Not Your Limitation',
    timestamp: new Date().toISOString()
  });
});

// Single Page Application route fallback to frontend home
app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api')) {
    return next();
  }
  const indexPath = path.join(frontendPath, 'index.html');
  res.sendFile(indexPath);
});

// Error handling
app.use(errorHandler);

// Start server
async function startServer() {
  await initDatabase();
  app.listen(PORT, () => {
    console.log(`========================================================`);
    console.log(`🚀 CareerPath Application Server Running on Port ${PORT}`);
    console.log(`🌐 Live URL: http://localhost:${PORT}`);
    console.log(`📚 Tagline: "Your Qualification Is Not Your Limitation"`);
    console.log(`========================================================`);
  });
}

startServer();

module.exports = app;
