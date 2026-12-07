const express = require('express');
const { addCourse, addStudentToCourses } = require('../controller/coursesController');
const router = express.Router();

router.post('/add', addCourse);
router.post('/addStudentCourses', addStudentToCourses);

module.exports = router;
