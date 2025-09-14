const express = require('express');
const { addGroup } = require('../controllers/addGroupController');
const { getGroup } = require('../controllers/getGroupController');
const { deleteGroup } = require('../controllers/deleteGroupController');

const router = express.Router();

router.post('/', addGroup);
router.get('/:id', getGroup);
router.delete('/:id', deleteGroup);

module.exports = router;
