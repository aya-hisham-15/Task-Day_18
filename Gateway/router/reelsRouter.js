const express = require('express');
const { addReelController } = require('../controllers/Reels/addReelController');
const { getReelController } = require('../controllers/Reels/getReelController');
const { deleteReelController } = require('../controllers/Reels/deleteReelController');

const router = express.Router();

router.post('/', addReelController);
router.get('/:id', getReelController);
router.delete('/:id', deleteReelController);

module.exports = router