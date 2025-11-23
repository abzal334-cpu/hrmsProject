// src/models/EmployeeTeam.js
const { DataTypes } = require('sequelize');
const { sequelize } = require('../db');

const EmployeeTeam = sequelize.define('EmployeeTeam', {
  assigned_at: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
});

module.exports = EmployeeTeam;
