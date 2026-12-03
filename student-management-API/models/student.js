const { DataTypes } = require('sequelize');
const sequelize = require('../utils/db-connection');

const Student = sequelize.define('Student', {
  name: {
    type: DataTypes.STRING,
  },
  email: {
    type: DataTypes.STRING,
    unique: true,
  },
  age: {
    type: DataTypes.INTEGER,
  },
});

module.exports = Student;
