const Reel = require('../models/Reel');

const getReel = async (req, res) => {
  try {
    const reel = await Reel.findById(req.params.id);
    if (!reel) return res.status(404).json({ message: "Reel not found" });

    res.json(reel);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getReel }