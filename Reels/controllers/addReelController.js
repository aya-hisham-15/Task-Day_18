const Reel = require('../models/Reel');

const addReel = async (req, res) => {
  try {
    const { videoUrl, caption, author } = req.body;
    if (!videoUrl || !author) {
      return res.status(400).json({ message: "Video URL and Author required" });
    }

    const reel = await Reel.create({ videoUrl, caption, author });
    res.status(201).json(reel);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { addReel }