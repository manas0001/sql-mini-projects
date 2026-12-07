const Post = require('./post');
const User = require('./user');
const Courses = require('./courses');
const Students = require('./student');
const StudentCourses = require('./studentCourses');

User.hasMany(Post);
Post.belongsTo(User);

// Many to Many
Courses.belongsToMany(Students, { through: StudentCourses });
Students.belongsToMany(Courses, { through: StudentCourses });

module.exports = {
  User,
  Post,
  StudentCourses,
  Students,
  Courses,
};
