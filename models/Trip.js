const mongoose = require('mongoose');

// This defines the structure for a single leg of the journey (e.g., Kochi -> Munnar)
const segmentSchema = new mongoose.Schema({
  from: { type: String, required: true },
  to: { type: String, required: true },
  startTime: { type: Date, required: true },
  endTime: { type: Date },
  transportMode: { 
    type: String, 
    enum: ['car', 'boat', 'bus', 'train', 'flight'], // Limits the transport to these options
    required: true 
  },
  notes: { type: String }
});

// This defines the main trip, which contains an array of the segments above
const tripSchema = new mongoose.Schema({
  ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  companions: { type: Number, default: 0 },
  segments: [segmentSchema] // This is an array that will hold all the journey segments
}, { timestamps: true });

module.exports = mongoose.model('Trip', tripSchema);
