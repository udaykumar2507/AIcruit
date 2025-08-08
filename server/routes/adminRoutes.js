const express = require('express');
const router = express.Router();
const {
  registerAdmin,
  loginAdmin,
  addAdminInfo,
  getAdminInfo
} = require('../controllers/adminController.js');
const  protect  = require('../middleware/auth.js');

router.post('/register', registerAdmin);
router.post('/login', loginAdmin);
router.put('/addinfo', protect, addAdminInfo);
router.get('/getinfo', protect, getAdminInfo);

module.exports = router;
