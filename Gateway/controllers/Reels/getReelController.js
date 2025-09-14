const { fetchREQUEST } = require('../../utils/fetchServer');

const getReelController = async (req, res) => {
  const data = await fetchREQUEST(`${'http://localhost:4002/reels'}/${req.params.id}`, {}, 'GET');
  res.json(data);
};

module.exports = { getReelController }
