const express = require('express');
const router = express.Router();
const HiddenGem = require('../models/HiddenGem');

// POST /api/gems - Submit a new hidden gem
router.post('/', async (req, res) => {
  try {
    const { name, submittedById, category, description, location, photoUrls, difficulty } = req.body;

    // The 'location' object must have 'type' and 'coordinates'
    if (!name || !submittedById || !category || !description || !location) {
      return res.status(400).json({ message: 'Required fields are missing.' });
    }

    const newGem = new HiddenGem({
      name,
      submittedById,
      category,
      description,
      location, // e.g., { type: "Point", coordinates: [78.4867, 17.3850] }
      photoUrls,
      difficulty
    });

    await newGem.save();
    res.status(201).json(newGem);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// GET /api/gems/nearby - Find gems near a specific location
// Example request: /api/gems/nearby?lon=78.4867&lat=17.3850
router.get('/nearby', async (req, res) => {
  try {
    const { lon, lat } = req.query;

    if (!lon || !lat) {
      return res.status(400).json({ message: 'Longitude and latitude are required.' });
    }

    const nearbyGems = await HiddenGem.find({
      location: {
        $near: {
          $geometry: {
            type: "Point",
            coordinates: [parseFloat(lon), parseFloat(lat)]
          },
          $maxDistance: 10000 // Find gems within 10,000 meters (10km)
        }
      }
    });

    res.json(nearbyGems);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});


module.exports = router;