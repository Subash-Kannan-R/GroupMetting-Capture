const express = require('express');
const Cluster = require('../models/Cluster');
const { formatDocs } = require('../utils/formatDoc');

const router = express.Router();

router.get('/federation/:federationId', async (req, res) => {
  try {
    const { federationId } = req.params;

    const clusters = await Cluster.find({
      federationId,
      isActive: true,
    }).sort({ clusterName: 1 });

    res.json(formatDocs(clusters));
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch clusters', error: error.message });
  }
});

module.exports = router;
