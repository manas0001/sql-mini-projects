const express = require('express');
const {
  addStudent,
  getStudents,
  getStudentByID,
  updateStudentByID,
  deleteStudentByID,
} = require('../controller/students');
const router = express.Router();

router.post('/', addStudent);
router.get('/', getStudents);
router.get('/:id', getStudentByID);
router.put('/:id', updateStudentByID);
router.delete('/:id', deleteStudentByID);

module.exports = router;
