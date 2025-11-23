// src/models/index.js
const { sequelize } = require('../db');

const Organisation = require('./Organisation');
const User = require('./User');
const Employee = require('./Employee');
const Team = require('./Team');
const EmployeeTeam = require('./EmployeeTeam');
const Log = require('./Log');

// Organisation relations
Organisation.hasMany(User, { foreignKey: 'organisation_id' });
User.belongsTo(Organisation, { foreignKey: 'organisation_id' });

Organisation.hasMany(Employee, { foreignKey: 'organisation_id' });
Employee.belongsTo(Organisation, { foreignKey: 'organisation_id' });

Organisation.hasMany(Team, { foreignKey: 'organisation_id' });
Team.belongsTo(Organisation, { foreignKey: 'organisation_id' });

// Many-to-many Employee <-> Team
Employee.belongsToMany(Team, {
  through: EmployeeTeam,
  foreignKey: 'employee_id',
  otherKey: 'team_id'
});
Team.belongsToMany(Employee, {
  through: EmployeeTeam,
  foreignKey: 'team_id',
  otherKey: 'employee_id'
});

// Logs
Organisation.hasMany(Log, { foreignKey: 'organisation_id' });
Log.belongsTo(Organisation, { foreignKey: 'organisation_id' });

User.hasMany(Log, { foreignKey: 'user_id' });
Log.belongsTo(User, { foreignKey: 'user_id' });

module.exports = {
  sequelize,
  Organisation,
  User,
  Employee,
  Team,
  EmployeeTeam,
  Log
};
