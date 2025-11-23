// src/controllers/logController.js
const { Log } = require('../models');

async function logAction({ organisationId, userId, action, meta = {} }) {
  try {
    await Log.create({
      organisation_id: organisationId || null,
      user_id: userId || null,
      action,
      meta
    });
  } catch (err) {
    console.error('Failed to write log:', err.message);
  }
}

module.exports = { logAction };
