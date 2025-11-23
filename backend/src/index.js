// src/index.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');

const { testConnection } = require('./db');
const { sequelize } = require('./models');
const { errorHandler } = require('./middlewares/errorHandler');

const authRoutes = require('./routes/authRoutes');
const employeeRoutes = require('./routes/employeeRoutes');
const teamRoutes = require('./routes/teamRoutes');
const logRoutes = require('./routes/logRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(cors());
app.use(express.json());

// Health check
app.get('/', (req, res) => {
  res.json({ message: 'HRMS backend is running 🚀' });
});

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/employees', employeeRoutes);
app.use('/api/teams', teamRoutes);
app.use('/api/logs', logRoutes);

// Error handler
app.use(errorHandler);

// Start server after DB sync
async function start() {
  try {
    await testConnection();

    // This will create tables if they don't exist
    await sequelize.sync();

    app.listen(PORT, () => {
      console.log(`✅ Server listening on port ${PORT}`);
    });
  } catch (err) {
    console.error('❌ Failed to start server:');
    console.error(err);   // <-- show full error object
    process.exit(1);
  }
}

start();
