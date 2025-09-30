const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');
require('dotenv').config();

// --- Import our routes ---
const authRoutes = require('./routes/authRoutes');
const tripRoutes = require('./routes/tripRoutes');
const diaryRoutes = require('./routes/diaryRoutes');
const hiddenGemsRoutes = require('./routes/hiddenGemsRoutes');
const uploadRoutes = require('./routes/uploadRoutes');
const profileRoutes = require('./routes/profileRoutes');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// --- Database Connection ---
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

// --- API Routes ---
app.use('/api/auth', authRoutes);
app.use('/api/trips', tripRoutes);
app.use('/api/diary', diaryRoutes);
app.use('/api/gems', hiddenGemsRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/profile', profileRoutes);

app.get('/', (req, res) => {
  res.send('API is running...');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));