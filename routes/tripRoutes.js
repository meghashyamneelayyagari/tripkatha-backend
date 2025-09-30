const express = require('express');
const router = express.Router();
const Trip = require('../models/Trip');

// POST /api/trips - Create a new trip
router.post('/', async (req, res) => {
  try {
    const { ownerId, title, companions, segments } = req.body;

    if (!ownerId || !title || !segments) {
      return res.status(400).json({ message: "ownerId, title, and segments are required." });
    }

    const newTrip = new Trip({
      ownerId,
      title,
      companions,
      segments
    });
    
    await newTrip.save();
    res.status(201).json(newTrip);
  } catch (error) {
    console.error("Error creating trip:", error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// GET /api/trips/:userId - Get all trips for a specific user
router.get('/:userId', async (req, res) => {
  try {
    const trips = await Trip.find({ ownerId: req.params.userId });
    if (!trips) {
      return res.status(404).json({ message: 'No trips found for this user' });
    }
    res.json(trips);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// DELETE /api/trips/:tripId - Delete a trip by its ID
router.delete('/:tripId', async (req, res) => {
  try {
    const { tripId } = req.params;
    const deletedTrip = await Trip.findByIdAndDelete(tripId);

    if (!deletedTrip) {
      return res.status(404).json({ message: 'Trip not found' });
    }

    res.status(200).json({ message: 'Trip deleted successfully' });
  } catch (error) { // <-- Braces were added here to fix the syntax error
    console.error("Error deleting trip:", error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;