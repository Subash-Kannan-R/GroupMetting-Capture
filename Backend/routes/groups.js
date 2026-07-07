const express = require('express');
const Group = require('../models/Group');
const { formatDocs } = require('../utils/formatDoc');

const router = express.Router();

router.get('/cluster/:clusterId', async (req, res) => {
  try {
    const { clusterId } = req.params;

    const groups = await Group.find({
      clusterId,
      isActive: true,
    }).sort({ groupName: 1 });

    res.json(formatDocs(groups));
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch groups', error: error.message });
  }
});

module.exports = router;
