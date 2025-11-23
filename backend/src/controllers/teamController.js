// src/controllers/teamController.js
const { Team, Employee, EmployeeTeam } = require('../models');
const { logAction } = require('./logController');

async function listTeams(req, res, next) {
  try {
    const teams = await Team.findAll({
      where: { organisation_id: req.user.orgId },
      include: [{ model: Employee }]
    });
    res.json(teams);
  } catch (err) {
    next(err);
  }
}

async function getTeam(req, res, next) {
  try {
    const { id } = req.params;
    const team = await Team.findOne({
      where: { id, organisation_id: req.user.orgId },
      include: [{ model: Employee }]
    });
    if (!team) return res.status(404).json({ message: 'Team not found' });
    res.json(team);
  } catch (err) {
    next(err);
  }
}

async function createTeam(req, res, next) {
  try {
    const { name, description } = req.body;
    const team = await Team.create({
      name,
      description,
      organisation_id: req.user.orgId
    });

    await logAction({
      organisationId: req.user.orgId,
      userId: req.user.userId,
      action: 'team_created',
      meta: { teamId: team.id }
    });

    res.status(201).json(team);
  } catch (err) {
    next(err);
  }
}

async function updateTeam(req, res, next) {
  try {
    const { id } = req.params;
    const team = await Team.findOne({
      where: { id, organisation_id: req.user.orgId }
    });
    if (!team) return res.status(404).json({ message: 'Team not found' });

    const { name, description } = req.body;
    await team.update({ name, description });

    await logAction({
      organisationId: req.user.orgId,
      userId: req.user.userId,
      action: 'team_updated',
      meta: { teamId: team.id }
    });

    res.json(team);
  } catch (err) {
    next(err);
  }
}

async function deleteTeam(req, res, next) {
  try {
    const { id } = req.params;
    const team = await Team.findOne({
      where: { id, organisation_id: req.user.orgId }
    });
    if (!team) return res.status(404).json({ message: 'Team not found' });

    await team.destroy();

    await logAction({
      organisationId: req.user.orgId,
      userId: req.user.userId,
      action: 'team_deleted',
      meta: { teamId: id }
    });

    res.json({ message: 'Team deleted' });
  } catch (err) {
    next(err);
  }
}

async function assignEmployee(req, res, next) {
  try {
    const { teamId } = req.params;
    const { employeeId } = req.body;

    const team = await Team.findOne({
      where: { id: teamId, organisation_id: req.user.orgId }
    });
    if (!team) return res.status(404).json({ message: 'Team not found' });

    const employee = await Employee.findOne({
      where: { id: employeeId, organisation_id: req.user.orgId }
    });
    if (!employee) return res.status(404).json({ message: 'Employee not found' });

    await EmployeeTeam.findOrCreate({
      where: { employee_id: employee.id, team_id: team.id }
    });

    await logAction({
      organisationId: req.user.orgId,
      userId: req.user.userId,
      action: 'assigned_employee_to_team',
      meta: { employeeId: employee.id, teamId: team.id }
    });

    res.json({ message: 'Employee assigned to team' });
  } catch (err) {
    next(err);
  }
}

async function unassignEmployee(req, res, next) {
  try {
    const { teamId } = req.params;
    const { employeeId } = req.body;

    const team = await Team.findOne({
      where: { id: teamId, organisation_id: req.user.orgId }
    });
    if (!team) return res.status(404).json({ message: 'Team not found' });

    const employee = await Employee.findOne({
      where: { id: employeeId, organisation_id: req.user.orgId }
    });
    if (!employee) return res.status(404).json({ message: 'Employee not found' });

    await EmployeeTeam.destroy({
      where: { employee_id: employee.id, team_id: team.id }
    });

    await logAction({
      organisationId: req.user.orgId,
      userId: req.user.userId,
      action: 'unassigned_employee_from_team',
      meta: { employeeId: employee.id, teamId: team.id }
    });

    res.json({ message: 'Employee unassigned from team' });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  listTeams,
  getTeam,
  createTeam,
  updateTeam,
  deleteTeam,
  assignEmployee,
  unassignEmployee
};
