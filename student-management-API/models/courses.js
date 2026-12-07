const sequelize = require('../utils/db-connection');
const { DataTypes } = require('sequelize');

const Courses = sequelize.define('Courses', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
});

module.exports = Courses;
