const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  email:    { type: String, required: true, unique: true },
  password: { type: String, required: true },
  mobile:   { type: String },
  name: { type: String },
  bio: { type: String },
  profilePictureUrl: { type: String },
  emergencyContacts: [
    {
      name: { type: String, required: true },
      phone: { type: String, required: true }
    }
  ],
  // --- ADD THIS LINE ---
  notificationsEnabled: { type: Boolean, default: true }

}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);