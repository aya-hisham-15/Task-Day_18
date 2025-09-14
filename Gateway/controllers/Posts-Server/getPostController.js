const { fetchREQUEST } = require('../../utils/fetchServer');

const getPostController = async (req, res) => {
  const data = await fetchREQUEST(`${'http://localhost:4000/posts'}/${req.params.id}`, {}, 'GET');
  res.json(data);
};

module.exports = { getPostController };
