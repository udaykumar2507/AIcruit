const Candidate = require('../models/Candidate.js');
const jwt = require('jsonwebtoken');
const { OAuth2Client } = require('google-auth-library');

// 1. Register
exports.registerCandidate = async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const candidate = await Candidate.create({ name, email, password });

    const token = jwt.sign({ id: candidate._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.status(201).json({ token });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 2. Login
exports.loginCandidate = async (req, res) => {
  const { email, password } = req.body;
  try {
    const candidate = await Candidate.findOne({ email });
    if (!candidate || !(await candidate.matchPassword(password)))
      return res.status(401).json({ message: 'Invalid credentials' });

    const token = jwt.sign({ id: candidate._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({ token });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 3. Add Info
exports.addCandidateInfo = async (req, res) => {
  const { phone, skills, resumeLink } = req.body;
  try {
    const candidate = await Candidate.findByIdAndUpdate(req.user.id, {
      phone,
      skills,
      resumeLink,
    }, { new: true });

    res.json(candidate);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 4. Get Info
exports.getCandidateInfo = async (req, res) => {
  try {
    const candidate = await Candidate.findById(req.user.id).select('-password');
    res.json(candidate);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 5. Google Login
const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

exports.googleLogin = async (req, res) => {
  const { token } = req.body;

  try {
    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: process.env.GOOGLE_CLIENT_ID
    });

    const payload = ticket.getPayload();
    const { email, name } = payload;

    let candidate = await Candidate.findOne({ email });

    if (!candidate) {
      // Register new user
      candidate = await Candidate.create({
        name,
        email,
        password: email + Date.now() // temp password
      });
    }

    const jwtToken = jwt.sign({ id: candidate._id }, process.env.JWT_SECRET, {
      expiresIn: '7d'
    });

    res.json({ token: jwtToken });
  } catch (err) {
    console.error(err);
    res.status(401).json({ message: 'Google login failed' });
  }
};

