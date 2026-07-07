const express = require('express');
const mongoose = require('mongoose');
const Capture = require('../models/Capture');
const { formatDoc, formatDocs } = require('../utils/formatDoc');
const { generateCaptureReport } = require('../services/jasperReport');

const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const {
      userId,
      federationId,
      clusterId,
      groupId,
      federationName,
      clusterName,
      groupName,
      userRole,
      institutionType,
      photoData,
      photoMimeType,
    } = req.body;

    if (!clusterId || !groupId || !clusterName || !groupName || !photoData) {
      return res.status(400).json({
        success: false,
        message: 'clusterId, groupId, clusterName, groupName, and photoData are required.',
      });
    }

    const capture = await Capture.create({
      userId: userId || undefined,
      federationId: federationId || undefined,
      clusterId,
      groupId,
      federationName,
      clusterName,
      groupName,
      userRole,
      institutionType,
      photoData,
      photoMimeType: photoMimeType || 'image/jpeg',
      capturedAt: new Date(),
    });

    const captureResponse = formatDoc(capture);
    delete captureResponse.photoData;

    res.status(201).json({
      success: true,
      message: 'Photo saved to database.',
      capture: captureResponse,
      reportUrl: `/api/captures/${capture._id}/report.pdf`,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to save capture', error: error.message });
  }
});

router.get('/', async (req, res) => {
  try {
    const captures = await Capture.find()
      .sort({ capturedAt: -1 })
      .select('-photoData');

    res.json(formatDocs(captures));
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch captures', error: error.message });
  }
});

router.get('/:id/photo', async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid Capture ID format' });
    }
    const capture = await Capture.findById(req.params.id);

    if (!capture) {
      return res.status(404).json({ message: 'Capture not found' });
    }

    const base64 = capture.photoData.includes(',')
      ? capture.photoData.split(',')[1]
      : capture.photoData;

    const buffer = Buffer.from(base64, 'base64');
    res.set('Content-Type', capture.photoMimeType || 'image/jpeg');
    res.send(buffer);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch photo', error: error.message });
  }
});

router.get('/:id/report.pdf', async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid Capture ID format' });
    }
    const capture = await Capture.findById(req.params.id);

    if (!capture) {
      return res.status(404).json({ message: 'Capture not found' });
    }

    const pdfBytes = await generateCaptureReport(capture);

    capture.reportGeneratedAt = new Date();
    await capture.save();

    res.set({
      'Content-Type': 'application/pdf',
      'Content-Disposition': `inline; filename="meeting-capture-${capture._id}.pdf"`,
      'Content-Length': pdfBytes.length,
    });
    res.send(Buffer.from(pdfBytes));
  } catch (error) {
    console.error('Jasper report error:', error);
    res.status(500).json({ message: 'Failed to generate Jasper report', error: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid Capture ID format' });
    }
    const capture = await Capture.findById(req.params.id).select('-photoData');

    if (!capture) {
      return res.status(404).json({ message: 'Capture not found' });
    }

    res.json(formatDoc(capture));
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch capture', error: error.message });
  }
});

module.exports = router;
