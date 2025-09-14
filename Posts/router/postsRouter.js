const express = require('express');
const { addPost } = require('../controllers/addPostController');
const { getPost } = require('../controllers/getPostController');
const { deletePost } = require('../controllers/deletePostController');
const { getUserPosts } = require('../controllers/userController');

const router = express.Router();

router.post('/', addPost);
router.get('/:id', getPost);
router.delete('/:id', deletePost);
router.get('/user/:userId', getUserPosts);

module.exports = router;
