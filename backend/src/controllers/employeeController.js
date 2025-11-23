// src/controllers/employeeController.js
const { Employee, Team } = require('../models');
const { logAction } = require('./logController');

async function listEmployees(req, res, next) {
  try {
    const employees = await Employee.findAll({
      where: { organisation_id: req.user.orgId },
      include: [{ model: Team }]
    });
    res.json(employees);
  } catch (err) {
    next(err);
  }
}

async function getEmployee(req, res, next) {
  try {
    const { id } = req.params;
    const employee = await Employee.findOne({
      where: { id, organisation_id: req.user.orgId },
      include: [{ model: Team }]
    });
    if (!employee) return res.status(404).json({ message: 'Employee not found' });
    res.json(employee);
  } catch (err) {
    next(err);
  }
}

async function createEmployee(req, res, next) {
  try {
    const { first_name, last_name, email, phone } = req.body;
    const employee = await Employee.create({
      first_name,
      last_name,
      email,
      phone,
      organisation_id: req.user.orgId
    });

    await logAction({
      organisationId: req.user.orgId,
      userId: req.user.userId,
      action: 'employee_created',
      meta: { employeeId: employee.id }
    });

    res.status(201).json(employee);
  } catch (err) {
    next(err);
  }
}

async function updateEmployee(req, res, next) {
  try {
    const { id } = req.params;
    const employee = await Employee.findOne({
      where: { id, organisation_id: req.user.orgId }
    });
    if (!employee) return res.status(404).json({ message: 'Employee not found' });

    const { first_name, last_name, email, phone } = req.body;
    await employee.update({ first_name, last_name, email, phone });

    await logAction({
      organisationId: req.user.orgId,
      userId: req.user.userId,
      action: 'employee_updated',
      meta: { employeeId: employee.id }
    });

    res.json(employee);
  } catch (err) {
    next(err);
  }
}

async function deleteEmployee(req, res, next) {
  try {
    const { id } = req.params;
    const employee = await Employee.findOne({
      where: { id, organisation_id: req.user.orgId }
    });
    if (!employee) return res.status(404).json({ message: 'Employee not found' });

    await employee.destroy();

    await logAction({
      organisationId: req.user.orgId,
      userId: req.user.userId,
      action: 'employee_deleted',
      meta: { employeeId: id }
    });

    res.json({ message: 'Employee deleted' });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  listEmployees,
  getEmployee,
  createEmployee,
  updateEmployee,
  deleteEmployee
};
