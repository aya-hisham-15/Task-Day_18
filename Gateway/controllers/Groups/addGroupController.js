const { fetchREQUEST } = require('../../utils/fetchServer');

const addGroupController = async (req, res) => {
  const data = await fetchREQUEST(`${'http://localhost:4001/groups'}`, req.body);
  res.json(data);
};

module.exports = { addGroupController }