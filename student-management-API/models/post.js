const sequelize = require('../utils/db-connection');
const { DataTypes } = require('sequelize');

const Post = sequelize.define('Post', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  postName: {
    type: DataTypes.STRING,
  },
});

module.exports = Post;
