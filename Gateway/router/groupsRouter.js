const express = require('express');
const { addGroupController } = require('../controllers/Groups/addGroupController');
const { getGroupController } = require('../controllers/Groups/getGroupController');
const { deleteGroupController } = require('../controllers/Groups/deleteGroupController');

const router = express.Router();

router.post('/', addGroupController);
router.get('/:id', getGroupController);
router.delete('/:id', deleteGroupController);

module.exports = router