const { fetchREQUEST } = require('../../utils/fetchServer');

const addReelController = async (req, res) => {
  const data = await fetchREQUEST(`${'http://localhost:4002/reels'}`, req.body);
  res.json(data);
};

module.exports = { addReelController }
