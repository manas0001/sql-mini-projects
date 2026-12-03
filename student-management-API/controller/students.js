const Student = require('../models/student');
const db = require('../utils/db-connection');

const addStudent = async (req, res) => {
  try {
    const { name, email, age } = req.body;
    const student = await Student.create({
      email,
      name,
      age,
    });
    console.log('Added student:', student);
    res.status(201).json({ message: 'Created Student', student });
  } catch (error) {
    console.log('Error in addStudent: ', error);
    res.status(500).json({ message: 'Unable to add student', error: error });
  }
};

const getStudents = async (req, res) => {
  try {
    const students = await Student.findAll();

    console.log('Fetched students: ', students);
    res.status(200).json({ allStudents: students });
  } catch (error) {
    console.log('Error in getStudents: ', error);
    res.status(500).send(error);
  }
};

const getStudentByID = async (req, res) => {
  try {
    const { id } = req.params;
    const student = await Student.findByPk(id);
    if (!student) {
      return res.status(404).send('Student not found');
    }

    console.log('Fetched student: ', student);
    res.send(student);
  } catch (error) {
    console.log('Error in getStudentById', error);
    res.status(500).send(error);
  }
};

const updateStudentByID = async (req, res) => {
  try {
    const { id } = req.params;
    const { name } = req.body;
    const student = await Student.findByPk(id);
    if (!student) {
      return res.status(404).send('Student not found');
    }
    student.name = name;
    const updated = await student.save();

    console.log('Updated student:', updated);
    res.json({ message: 'Updated student', updated });
  } catch (error) {
    console.log('Error in update: ', error);
    res.send(error);
  }
};

const deleteStudentByID = async (req, res) => {
  try {
    const { id } = req.params;
    const student = await Student.findByPk(id);
    if (!student) {
      console.log('Not found student');
      return res.status(404).send('Student not found');
    }

    await student.destroy();

    res.json({ message: 'Deleted student' });
  } catch (error) {
    console.log('Error in delete student', error);
    res.json({ message: 'Deleted student', error });
  }
};

module.exports = {
  addStudent,
  getStudents,
  getStudentByID,
  updateStudentByID,
  deleteStudentByID,
};
