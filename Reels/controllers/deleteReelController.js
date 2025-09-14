const Reel = require('../models/Reel');

const deleteReel = async (req, res) => {
  try {
    const { id } = req.params;
    const { userId } = req.body;

    const reel = await Reel.findById(id);
    if (!reel) return res.status(404).json({ message: "Reel not found" });

    if (reel.author !== userId) {
      return res.status(403).json({ message: "Not allowed to delete this reel" });
    }

    await Reel.findByIdAndDelete(id);
    res.json({ message: "Reel deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { deleteReel }