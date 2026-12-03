const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('db', 'postgres', '123', {
  dialect: 'postgres',
  host: 'localhost',
  logging: false, //true by default and loggs the sql query sequelizer is running on the db
});

async function connectDB() {
  try {
    await sequelize.authenticate();
    console.log('Connected to PostgreSQL successfully.');
  } catch (error) {
    console.log('Unable to connect to the database:', error);
  }
}

connectDB();

module.exports = sequelize;
