const mongoose = require('mongoose');

const adminSchema = new mongoose.Schema({
  companyId: { type: String, required: true, unique: true },
  companyName: { type: String, required: true },

  // Extra Info
  address: String,
  contactNumber: String,
  description: String,
});

module.exports = mongoose.model('Admin', adminSchema);
