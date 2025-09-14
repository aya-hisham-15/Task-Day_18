const Group = require('../models/Group');

const getGroup = async (req, res) => {
  try {
    const group = await Group.findById(req.params.id);
    if (!group) return res.status(404).json({ message: "Group not found" });

    res.json(group);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {getGroup}
