const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const salesRoutes = require('./routes/salesRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Fail fast if Mongo URI missing in deployed envs
if (!process.env.MONGODB_URI) {
  console.error('❌ MONGODB_URI is not set. Please configure it in your environment variables.');
}

// Do not buffer commands while disconnected; fail fast instead
mongoose.set('bufferCommands', false);

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Database connection
const MONGODB_URI =
  process.env.MONGODB_URI || 'mongodb://localhost:27017/Sales';

mongoose
  .connect(MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    serverSelectionTimeoutMS: 10000,
    connectTimeoutMS: 10000,
    socketTimeoutMS: 20000,
  })
  .then(() => console.log('✅ MongoDB connected successfully'))
  .catch((err) => console.error('❌ MongoDB connection error:', err));

// Guard middleware to surface DB connectivity issues quickly
const requireDbConnection = (req, res, next) => {
  const state = mongoose.connection.readyState;
  // 1 = connected, 2 = connecting, 0 = disconnected, 3 = disconnecting
  if (state !== 1) {
    return res.status(503).json({
      error: 'Database unavailable',
      message:
        'MongoDB is not connected. Verify MONGODB_URI and network access, then redeploy.',
      state,
    });
  }
  return next();
};

// Routes
app.use('/api/sales', requireDbConnection, salesRoutes);

// Health check (support both /health and /api/health for Vercel routing)
app.get(['/health', '/api/health'], (req, res) => {
  res.json({
    status: 'OK',
    message: 'Retail Sales Management API is running',
    dbState: mongoose.connection.readyState,
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: 'Something went wrong!',
    message: err.message,
  });
});

// Export app for serverless (Vercel) while still supporting local dev
if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
  });
}

module.exports = app;