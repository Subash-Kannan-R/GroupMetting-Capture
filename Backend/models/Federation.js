const mongoose = require('mongoose');

const federationSchema = new mongoose.Schema(
  {
    federationName: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    federationCode: { type: String, required: true, trim: true, length: 3 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Federation', federationSchema);
