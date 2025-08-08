// server.js
const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const adminRoutes = require('./routes/adminRoutes.js');
const candidateRoutes = require('./routes/candidateRoutes.js');
const cors = require('cors');

dotenv.config();
connectDB();

const app = express();
app.use(cors({
  origin: 'http://localhost:3000', 
  credentials: true
}));
app.use(express.json());

app.use('/api/admin', adminRoutes);
app.use('/api/candidate', candidateRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
