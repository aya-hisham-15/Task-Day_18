const Post = require('../models/Post');

const getUserPosts = async (req, res) => {
  try {
    const { userId } = req.params;
    const posts = await Post.find({ author: userId });
    res.json(posts);
  } catch (err) {
    res.status(500).json({message:error });
  }
}

module.exports = {getUserPosts}
