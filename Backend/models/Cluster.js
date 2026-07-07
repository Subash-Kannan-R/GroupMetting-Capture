const mongoose = require('mongoose');

const clusterSchema = new mongoose.Schema(
  {
    federationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Federation',
      required: true,
    },
    clusterName: { type: String, required: true, trim: true },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Cluster', clusterSchema);
