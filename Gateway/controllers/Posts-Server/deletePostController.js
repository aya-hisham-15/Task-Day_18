const { fetchREQUEST } = require('../../utils/fetchServer');

const deletePostController = async (req, res) => {
  const data = await fetchREQUEST(`${'http://localhost:4000/posts'}/${req.params.id}`, req.body, 'DELETE');
  res.json(data);
};

module.exports = { deletePostController };
