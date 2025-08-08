const Admin = require('../models/Admin.js');
const jwt = require('jsonwebtoken');

// 1. Register
exports.registerAdmin = async (req, res) => {
  const { companyId, companyName } = req.body;
  try {
    const admin = await Admin.create({ companyId, companyName });
    res.status(201).json(admin);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 2. Login
exports.loginAdmin = async (req, res) => {
  const { companyId, companyName } = req.body;
  try {
    const admin = await Admin.findOne({ companyId, companyName });
    if (!admin) return res.status(401).json({ message: 'Invalid credentials' });

    const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({ token });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 3. Add Info
exports.addAdminInfo = async (req, res) => {
  const { address, contactNumber, description } = req.body;
  try {
    const admin = await Admin.findByIdAndUpdate(req.user.id, {
      address,
      contactNumber,
      description,
    }, { new: true });

    res.json(admin);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 4. Get Info
exports.getAdminInfo = async (req, res) => {
  try {
    const admin = await Admin.findById(req.user.id);
    res.json(admin);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
