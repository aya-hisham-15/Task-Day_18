const { fetchREQUEST } = require('../../utils/fetchServer');

const deleteReelController = async (req, res) => {
  const data = await fetchREQUEST(`${'http://localhost:4002/reels'}/${req.params.id}`, req.body, 'DELETE');
  res.json(data);
};

module.exports = { deleteReelController }