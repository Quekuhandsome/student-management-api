//In-memory student database
let students = [
  {
    id: 1,
    name: "Wonder Yaotse",
    course: "Computer Science",
    level: 400,
  },
  {
    id: 2,
    name: "Wilson Attipoe",
    course: "Cybersecurity",
    level: 300,
  },
  {
    id: 3,
    name: "Ama Serwaa",
    course: "Information Technology",
    level: 300,
  },
];
let nextId = 4;
//Get all styudents
const getAllStudents = (req, res) => {
  res.status(200).json(students);
};

//Get Student by Id
const getStudentById = (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      err: "Invalid student ID",
    });
  }
  //find student ID and match it with the id in the request parameter
  const student = students.find((s) => s.id === id);
  //if no Student found
  if (!student) {
    return res.status(404).json({
      err: "Student not found",
    });
  }
  res.status(200).json({ student });
};

//Create new student
const createStudent = (req, res) => {
  const { name, course, level } = req.body || {};
  if (
    typeof name !== "string" ||
    !name.trim() ||
    typeof course !== "string" ||
    !course.trim() ||
    !Number.isInteger(level) ||
    level < 100 ||
    level > 400
  ) {
    return res.status(400).json({
      err: "Provide a valid name, course, and level between 100 and 400",
    });
  }
  const newStudent = {
    id: nextId++,
    name: name.trim(),
    course: course.trim(),
    level,
  };
  //add student to the array
  students.push(newStudent);
  res.status(201).json(newStudent);
};

//Update a student
const updateStudent = (req, res) => {
  //get student's id
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
       err: "Invalid student ID" ,
      });
  }

  const student = students.find((s) => s.id === id);
  if (!student) {
    return res.status(404).json({
      err: "Student Not found",
    });
  }

  const { name, course, level } = req.body || {};
  if (name === undefined && 
    course === undefined && 
    level === undefined) {
    return res.status(400).json({
      err: "provide atleast one fied to update",
    });
  }
  if (name !== undefined) {
    if (typeof name !== "string" || !name.trim()) {
      return res.status(400).json({
        err: "Name must be a non-empty string",
      });
    }
    student.name = name.trim();
  }
  if (course !== undefined){
    if (typeof course !== "string" || !course.trim()) {
      return res.status(400).json({
        err: "Course must be non-empty string",
      });
    }
  student.course = course.trim();
  }
  if (level !== undefined) {
    if (
      typeof level !== "number" ||
      !Number.isInteger(level) ||
      level < 100 ||
      level > 400
    ) {
      return res.status(400).json({
        error: "Level must be a number between 100 and 400",
      });
    }
    student.level = level;
  }
  res.status(200).json(student);
};

// Delete a student
const deleteStudent = (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      error: "Invalid student ID",
    });
  }

  let student = students.find((s) => s.id === id);

  if (!student) {
    return res.status(404).json({
      error: "Student not found",
    });
  }

  students = students.filter((s) => s.id !== id);

  res.status(200).json({
    message: "Student deleted successfully",
  });
};

//Export the controller functions
module.exports = {
  getAllStudents,
  getStudentById,
  updateStudent,
  createStudent,
  deleteStudent,
};
