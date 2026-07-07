const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    federationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Federation',
      required: true,
    },
    institutionType: { type: String, required: true, trim: true },
    userRole: { type: String, required: true, trim: true },
    password: { type: String, required: true },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);
