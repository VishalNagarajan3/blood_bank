const mongoose = require('mongoose');

const bloodRequestSchema = new mongoose.Schema(
  {
    patientName: { type: String, required: true, trim: true },
    hospital: { type: String, required: true, trim: true },
    bloodGroup: {
      type: String,
      required: true,
      enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']
    },
    units: { type: Number, required: true, min: 1 },
    contactPhone: { type: String, required: true, trim: true },
    urgency: { type: String, enum: ['normal', 'urgent', 'critical'], default: 'normal' },
    status: { type: String, enum: ['pending', 'approved', 'fulfilled', 'cancelled'], default: 'pending' },
    requiredBy: Date,
    notes: { type: String, trim: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model('BloodRequest', bloodRequestSchema);
