const mongoose = require('mongoose');

const ReelSchema = new mongoose.Schema({
  videoUrl: { 
    type: String,
    required: true
  },
  caption: {
    type: String,
    trim: true 
  },
  author: {
    type: String,
    required: true
  }, 
  likes: [{
    type: String
  }],
  comments: [
    {
      user: { type: String },
      text: { type: String, required: true },
      createdAt: { type: Date, default: Date.now }
    }
  ]
}, { timestamps: true });


const Reel = mongoose.model('reels', ReelSchema);
module.exports = { Reel }