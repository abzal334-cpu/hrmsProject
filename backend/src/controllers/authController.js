// src/controllers/authController.js
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { Organisation, User } = require('../models');
const { logAction } = require('./logController');

const SALT_ROUNDS = 10;

async function register(req, res, next) {
  try {
    const { orgName, adminName, email, password } = req.body;

    if (!orgName || !adminName || !email || !password) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const exists = await User.findOne({ where: { email } });
    if (exists) {
      return res.status(400).json({ message: 'User with this email already exists' });
    }

    const organisation = await Organisation.create({ name: orgName });
    const password_hash = await bcrypt.hash(password, SALT_ROUNDS);

    const user = await User.create({
      email,
      password_hash,
      name: adminName,
      organisation_id: organisation.id
    });

    const token = jwt.sign(
      { userId: user.id, orgId: organisation.id },
      process.env.JWT_SECRET,
      { expiresIn: '8h' }
    );

    await logAction({
      organisationId: organisation.id,
      userId: user.id,
      action: 'organisation_created',
      meta: { organisationId: organisation.id, userId: user.id }
    });

    return res.status(201).json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        organisation_id: organisation.id
      }
    });
  } catch (err) {
    next(err);
  }
}

async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ message: 'Missing email or password' });

    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });

    const match = await bcrypt.compare(password, user.password_hash);
    if (!match) return res.status(401).json({ message: 'Invalid credentials' });

    const token = jwt.sign(
      { userId: user.id, orgId: user.organisation_id },
      process.env.JWT_SECRET,
      { expiresIn: '8h' }
    );

    await logAction({
      organisationId: user.organisation_id,
      userId: user.id,
      action: 'user_logged_in',
      meta: { userId: user.id }
    });

    return res.json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        organisation_id: user.organisation_id
      }
    });
  } catch (err) {
    next(err);
  }
}

module.exports = { register, login };
