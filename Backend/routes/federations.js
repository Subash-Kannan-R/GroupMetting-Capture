const express = require('express');
const Federation = require('../models/Federation');
const { formatDocs } = require('../utils/formatDoc');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const federations = await Federation.find({ isActive: true }).sort({ federationName: 1 });
    res.json(formatDocs(federations));
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch federations', error: error.message });
  }
});

module.exports = router;
