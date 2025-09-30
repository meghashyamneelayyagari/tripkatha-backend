const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Trip = require('../models/Trip');
const DiaryEntry = require('../models/DiaryEntry');

// GET /api/profile/:userId - Get a user's complete profile data with LIVE stats
router.get('/:userId', async (req, res) => {
  try {
    const { userId } = req.params;

    // 1. Fetch user's basic info
    const user = await User.findById(userId).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // 2. Calculate trip count in real-time
    const tripCount = await Trip.countDocuments({ ownerId: userId });

    // 3. Calculate photo count in real-time
    const photoStats = await DiaryEntry.aggregate([
      { $match: { authorId: user._id } },
      { $unwind: '$photoUrls' },
      { $count: 'totalPhotos' }
    ]);
    const photoCount = photoStats.length > 0 ? photoStats[0].totalPhotos : 0;
    
    // 4. Calculate unique places visited in real-time
    const placesStats = await Trip.aggregate([
        { $match: { ownerId: user._id } },
        { $unwind: '$segments' },
        { $group: { _id: null, uniquePlaces: { $addToSet: '$segments.to' } } }
    ]);
    const placesCount = placesStats.length > 0 ? placesStats[0].uniquePlaces.length : 0;

    // 5. Combine everything into a single response
    const profileData = {
      name: user.name,
      bio: user.bio,
      memberSince: user.createdAt,
      stats: {
        trips: tripCount,
        places: placesCount,
        photos: photoCount
      },
      settings: {
        notifications: user.notificationsEnabled,
      }
    };

    res.json(profileData);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// PUT /api/profile/:userId - Update a user's profile
router.put('/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const { name, bio, notificationsEnabled } = req.body;

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { name, bio, notificationsEnabled },
      { new: true }
    ).select('-password');

    if (!updatedUser) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(updatedUser);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;