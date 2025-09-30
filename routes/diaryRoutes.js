const express = require('express');
const router = express.Router();
const DiaryEntry = require('../models/DiaryEntry');

// POST /api/diary - Create a new diary entry
router.post('/', async (req, res) => {
  try {
    const { authorId, content, photoUrls, tripId } = req.body;

    if (!authorId || !content) {
      return res.status(400).json({ message: 'Author ID and content are required.' });
    }

    const newEntry = new DiaryEntry({
      authorId,
      content,
      photoUrls,
      tripId
    });

    await newEntry.save();
    res.status(201).json(newEntry);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// GET /api/diary/:authorId - Get all diary entries for a specific user
router.get('/:authorId', async (req, res) => {
  try {
    const entries = await DiaryEntry.find({ authorId: req.params.authorId })
                                    .sort({ createdAt: -1 }); // Show newest first
    
    if (!entries) {
      return res.status(404).json({ message: 'No entries found for this user' });
    }

    res.json(entries);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;