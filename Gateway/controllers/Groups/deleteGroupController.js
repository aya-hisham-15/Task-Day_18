const { fetchREQUEST } = require('../../utils/fetchServer');

const deleteGroupController = async (req, res) => {
  const data = await fetchREQUEST(`${'http://localhost:4001/groups'}/${req.params.id}`, req.body, 'DELETE');
  res.json(data);
};

module.exports = { deleteGroupController };
