// src/routes/logRoutes.js
const express = require('express');
const router = express.Router();
const { authMiddleware } = require('../middlewares/authMiddleware');
const { Log } = require('../models');

router.use(authMiddleware);

// Simple admin-only check – in real app you'd add role, but for now:
// allow all authenticated users of the org to view logs.
router.get('/', async (req, res, next) => {
  try {
    const logs = await Log.findAll({
      where: { organisation_id: req.user.orgId },
      order: [['timestamp', 'DESC']],
      limit: 100
    });
    res.json(logs);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
