const Post = require('../models/Post');

const addPost = async (req, res) => {
  try {
    const { content, author, group, attachments } = req.body;
    if (!content || !author) {
      return res.status(400).json({ message: "Content and Author required" });
    }

    const post = await Post.create({
     content,
     author,
     group,
     attachments
    });
    await post.save();
    res.status(201).json({ message: "Post created successfully"});
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {addPost}
