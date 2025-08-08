const express = require('express');
const router = express.Router();
const {
  registerCandidate,
  loginCandidate,
  addCandidateInfo,
  getCandidateInfo,
  googleLogin,
} = require('../controllers/candidateController.js');
const  protect  = require('../middleware/auth.js');

router.post('/register', registerCandidate);
router.post('/login', loginCandidate);
router.post('/google-login', googleLogin);
router.put('/addinfo', protect, addCandidateInfo);
router.get('/getinfo', protect, getCandidateInfo);

module.exports = router;
