const { User, Post } = require('../models');

const createUser = async (req, res) => {
  try {
    const { name, email, posts = [] } = req.body;
    const user = await User.create(
      { name, email, Posts: posts },
      { include: Post }
    );
    res.status(201).json(user);
  } catch (error) {
    res.status(500).json({ message: 'Unable to create user', error: error.message });
  }
};

const getUsersWithPosts = async (req, res) => {
  try {
    const users = await User.findAll({ include: Post });
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: 'Unable to fetch users', error: error.message });
  }
};

module.exports = { createUser, getUsersWithPosts };
