const { fetchREQUEST } = require('../../utils/fetchServer');


const addPostController = async (req, res) => {
  const data = await fetchREQUEST(`${'http://localhost:4000/posts'}`, req.body);
  res.json(data);
};

module.exports = { addPostController };
