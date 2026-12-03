const db = require('../utils/db-connection');

const addStudent = (req, res) => {
  const { name, email, age } = req.body;

  const insertQuery = `
        INSERT INTO STUDENTS(name, email, age) VALUES ($1,$2,$3) returning *;
    `;

  db.query(insertQuery, [name, email, age], (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ message: err.message });
    }

    if (result.rowCount === 0) {
      console.log('Failed to insert values into the db Table');
      return res.send('Failed to insert into db table');
    }

    res.status(201).json({ insertedRow: result.rows[0] });
  });
};

const getStudents = (req, res) => {
  const getQuery = `SELECT * FROM STUDENTS`;

  db.query(getQuery, (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ message: err.message });
    }

    if (result.rowCount === 0) {
      console.log('Students not found');
      return res.status(404).send('Students not found');
    }

    res.status(200).json({ students: result.rows });
  });
};

const getStudentByID = (req, res) => {
  const { id } = req.params;
  const getQuery = `SELECT * FROM STUDENTS WHERE id = $1`;

  db.query(getQuery, [id], (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ message: err.message });
    }

    if (result.rowCount === 0) {
      console.log('Student not found');
      return res.status(404).send('Student not found');
    }

    res.status(200).json({ student: result.rows[0] });
  });
};

const updateStudentByID = (req, res) => {
  const { id } = req.params;
  const { name, email, age } = req.body;

  const updateQuery = `UPDATE STUDENTS set name = $1, email = $2, age = $3 where id = $4 returning *`;

  db.query(updateQuery, [name, email, age, id], (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ message: err.message });
    }

    if (result.rowCount === 0) {
      console.log('Student not found');
      return res.status(404).send('Student not found');
    }

    res.status(200).json({ updatedStudent: result.rows[0] });
  });
};

const deleteStudentByID = (req, res) => {
  const { id } = req.params;

  const updateQuery = `DELETE FROM STUDENTS where id = $1 returning *`;

  db.query(updateQuery, [id], (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ message: err.message });
    }

    if (result.rowCount === 0) {
      console.log('Student not found');
      return res.status(404).send('Student not found');
    }

    res.status(200).json({ deletedStudent: result.rows[0] });
  });
};

module.exports = {
  addStudent,
  getStudents,
  getStudentByID,
  updateStudentByID,
  deleteStudentByID,
};
