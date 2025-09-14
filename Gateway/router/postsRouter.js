const express = require('express');
const { addPostController } = require('../controllers/Posts-Server/addPostController');
const { getPostController } = require('../controllers/Posts-Server/getPostController');
const { deletePostController } = require('../controllers/Posts-Server/deletePostController');
const { getUserPostsController } = require('../controllers/Posts-Server/userController');

const router = express.Router();

router.post('/', addPostController);
router.get('/:id', getPostController);
router.delete('/:id', deletePostController);
router.get('/user/:userId', getUserPostsController);

module.exports = router