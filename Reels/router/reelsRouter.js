const express = require('express');
const { addReel } = require('../controllers/addReelController');
const { getReel } = require('../controllers/getReelController');
const { deleteReel } = require('../controllers/deleteReelController');

const router = express.Router();

router.post('/', addReel);
router.get('/:id', getReel);
router.delete('/:id', deleteReel);

module.exports = router