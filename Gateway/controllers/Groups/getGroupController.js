const { fetchREQUEST } = require('../../utils/fetchServer');

const getGroupController = async (req, res) => {
  const data = await fetchREQUEST(`${'http://localhost:4001/groups'}/${req.params.id}`, {}, 'GET');
  res.json(data);
};

module.exports = { getGroupController };
