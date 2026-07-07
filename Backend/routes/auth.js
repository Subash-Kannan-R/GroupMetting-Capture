const express = require('express');
const Federation = require('../models/Federation');
const User = require('../models/User');
const { INSTITUTION_TYPES, USER_ROLES } = require('../config/constants');
const { formatDoc } = require('../utils/formatDoc');

const router = express.Router();

router.get('/institution-types', (req, res) => {
  res.json(INSTITUTION_TYPES);
});

router.get('/user-roles', (req, res) => {
  res.json(USER_ROLES);
});

router.post('/validate-federation-code', async (req, res) => {
  try {
    const { federation, location, federationCode } = req.body;

    if (!federation || !location || !federationCode) {
      return res.status(400).json({
        valid: false,
        message: 'Federation, location, and federation code are required.',
      });
    }

    const match = await Federation.findOne({
      federationName: federation,
      location,
      federationCode,
      isActive: true,
    });

    if (!match) {
      return res.json({
        valid: false,
        message: 'Invalid federation code for the selected federation and location.',
      });
    }

    res.json({ valid: true, federation: formatDoc(match) });
  } catch (error) {
    res.status(500).json({ message: 'Validation failed', error: error.message });
  }
});

router.post('/login', async (req, res) => {
  try {
    const {
      federation,
      location,
      federationCode,
      institutionType,
      userRole,
      password,
    } = req.body;

    if (!federation || !location || !federationCode || !institutionType || !userRole || !password) {
      return res.status(400).json({
        success: false,
        message: 'All login fields are required.',
      });
    }

    const federationRecord = await Federation.findOne({
      federationName: federation,
      location,
      federationCode,
      isActive: true,
    });

    if (!federationRecord) {
      return res.json({
        success: false,
        message: 'Invalid federation, location, or federation code.',
      });
    }

    const user = await User.findOne({
      federationId: federationRecord._id,
      institutionType,
      userRole,
      isActive: true,
    });

    if (!user || user.password !== password) {
      return res.json({
        success: false,
        message: 'Invalid credentials. Please check institution type, role, and password.',
      });
    }

    res.json({
      success: true,
      user: formatDoc(user),
      federation: formatDoc(federationRecord),
    });
  } catch (error) {
    res.status(500).json({ message: 'Login failed', error: error.message });
  }
});

module.exports = router;
