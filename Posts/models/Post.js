const mongoose = require('mongoose');

const PostSchema = new mongoose.Schema({
  content: {
    type: String,
    required: true,
    trim: true,
  },
  authorId: {
    type: String,
    required: true
  },
  groupId: {
    type: String, 
    default: null
  },
  attachments: [String],
  likes: [String],      
  comments: [
    {
      userId: { type: String, required: true },
      text: { type: String, required: true },
      createdAt: { type: Date, default: Date.now }
    }
  ]
}, { timestamps: true });

module.exports = mongoose.model('Post', PostSchema);
