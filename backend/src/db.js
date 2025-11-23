// src/db.js
require('dotenv').config();
const { Sequelize } = require('sequelize');

console.log('DB CONFIG:', {
  DB_NAME: process.env.DB_NAME,
  DB_USER: process.env.DB_USER,
  DB_HOST: process.env.DB_HOST,
  DB_PORT: process.env.DB_PORT
});

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASS,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: 'mysql', // using MySQL
    logging: false,
    define: {
      underscored: true
    }
  }
);

async function testConnection() {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connection has been established successfully.');
  } catch (err) {
    console.error('❌ Unable to connect to the database:');
    console.error(err);        // <-- show full error object
    throw err;                 // <-- rethrow so start() fails with details
  }
}

module.exports = { sequelize, testConnection };
