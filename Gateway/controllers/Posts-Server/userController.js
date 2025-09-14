const { fetchREQUEST } = require('../../utils/fetchServer');

const getUserPostsController = async (req, res) => {
  const data = await fetchREQUEST(`${'http://localhost:4000/posts'}/user/${req.params.userId}`, {}, 'GET');
  res.json(data);
};

module.exports = { getUserPostsController };
