// src/models/Team.js
const { DataTypes } = require('sequelize');
const { sequelize } = require('../db');

const Team = sequelize.define('Team', {
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  description: DataTypes.TEXT
});

module.exports = Team;
