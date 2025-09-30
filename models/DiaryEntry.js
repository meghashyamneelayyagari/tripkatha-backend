const mongoose = require('mongoose');

const diaryEntrySchema = new mongoose.Schema({
  // Link to the user who wrote the entry
  authorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  
  // Optional: Link the entry to a specific trip
  tripId: { type: mongoose.Schema.Types.ObjectId, ref: 'Trip' },
  
  // The main text content of the diary entry
  content: { type: String, required: true },
  
  // An array to store URLs of photos uploaded with the entry
  photoUrls: [{ type: String }],
  
  // An array to store the IDs of users who liked the entry
  likes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }]
  
}, { timestamps: true });

module.exports = mongoose.model('DiaryEntry', diaryEntrySchema);