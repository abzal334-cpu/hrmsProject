// src/models/Log.js
const { DataTypes } = require('sequelize');
const { sequelize } = require('../db');

const Log = sequelize.define('Log', {
  action: {
    type: DataTypes.STRING,
    allowNull: false
  },
  meta: {
    type: DataTypes.JSON // works on Postgres and MySQL via Sequelize
  },
  timestamp: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
});

module.exports = Log;
