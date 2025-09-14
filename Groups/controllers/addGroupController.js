const Group = require('../models/Group');

const addGroup = async (req, res) => {
  try {
    const { name, description, creator } = req.body;
    if (!name || !creator) {
      return res.status(400).json({ message: "Name and Creator required" });
    }

    const group = await Group.create({
        name,
        description,
        creator,
        members: [creator]
    });
    await group.save();
    res.status(201).json(group);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {addGroup}
