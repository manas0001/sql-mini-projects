const express = require('express');
const studentRouter = require('./routes/students');
const Student = require('./models/student');

const app = express();

app.use(express.json());

app.use('/students', studentRouter);

Student.sync({ alter: true })
  .then(() => {
    app.listen(3000, () => console.log('Server is running on port 3000'));
  })
  .catch(error => console.log(error));
