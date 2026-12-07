const express = require('express');
const db = require('./utils/db-connection');

require('./models');

const studentRouter = require('./routes/students');
const userRouter = require('./routes/users');
const courseRouter = require('./routes/courseRoutes');

const app = express();

app.use(express.json());

app.use('/students', studentRouter);
app.use('/users', userRouter);
app.use('/courses', courseRouter);

db.sync({ alter: true })
  .then(() => {
    app.listen(3000, () => console.log('Server is running on port 3000'));
  })
  .catch(error => console.log(error));
