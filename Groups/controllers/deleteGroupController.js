const Group = require('../models/Group');

const deleteGroup = async (req, res) => {
  try {
    const { id } = req.params;
    const { userId } = req.body;

    const group = await Group.findById(id);
    if (!group) return res.status(404).json({ message: "Group not found" });

    if (group.creator !== userId) {
      return res.status(403).json({ message: "Not allowed to delete this group" });
    }

    await Group.findByIdAndDelete(id);
    res.json({ message: "Group deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {deleteGroup}
