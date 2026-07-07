const mongoose = require('mongoose');

const captureSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    federationId: { type: mongoose.Schema.Types.ObjectId, ref: 'Federation' },
    clusterId: { type: mongoose.Schema.Types.ObjectId, ref: 'Cluster', required: true },
    groupId: { type: mongoose.Schema.Types.ObjectId, ref: 'Group', required: true },
    federationName: { type: String, trim: true },
    clusterName: { type: String, required: true, trim: true },
    groupName: { type: String, required: true, trim: true },
    userRole: { type: String, trim: true },
    institutionType: { type: String, trim: true },
    photoData: { type: String, required: true },
    photoMimeType: { type: String, default: 'image/jpeg' },
    capturedAt: { type: Date, default: Date.now },
    reportGeneratedAt: { type: Date },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Capture', captureSchema);
