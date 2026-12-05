const express = require('express');
const { createUser, getUsersWithPosts } = require('../controller/userController');

const router = express.Router();

router.post('/', createUser);
router.get('/', getUsersWithPosts);

module.exports = router;
