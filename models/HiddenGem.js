const mongoose = require('mongoose');

const hiddenGemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  
  // Link to the user who submitted this gem
  submittedById: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  
  category: { type: String, enum: ['Nature', 'Culture', 'Adventure', 'Food'], required: true },
  
  description: { type: String, required: true },
  
  // Special field for storing geographic coordinates
  location: {
    type: { type: String, enum: ['Point'], required: true },
    coordinates: { type: [Number], required: true } // Format: [Longitude, Latitude]
  },
  
  photoUrls: [{ type: String }],
  
  difficulty: { type: String, enum: ['Easy', 'Moderate', 'Hard'] }
});

// This is a crucial line that creates a special geospatial index.
// This index powers the "find nearby" functionality efficiently.
hiddenGemSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('HiddenGem', hiddenGemSchema);