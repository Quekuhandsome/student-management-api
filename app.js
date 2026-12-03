require("dotenv").config();
const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

//Middleware
app.use(express.json());

//Home Route
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Welcome to Student Management API",
  });
});
//In-memory database
let students = [
  {
    id: 1,
    name: "John Mensah",
    course: "Computer Science",
    level: 200,
  },
  {
    id: 2,
    name: "Ama Serwaa",
    course: "Information Technology",
    level: 300,
  },
];
let nextId = 3;

//Get all students || Retrieve all students
app.get("/students", (req, res) => {
  res.json(students);
});

//Get Student by ID || Reyrieve One student
app.get("/students/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const student = students.find((s) => s.id === id);

  if (!student) {
    return res.status(404).json({
      error: "Student not found",
    });
  }
  res.json(student);
});

//Post a new student || Create a new student
app.post("/students", (req, res) => {
  const { name, course, level } = req.body;

  //Basic Validation
  if (
    typeof name !== "string" ||
    !name.trim() ||
    typeof course !== "string" ||
    !course.trim() ||
    typeof level !== "number" ||
    !Number.isInteger(level) ||
    level < 100 ||
    level > 400
  ) {
    return res.status(400).json({
      err: "Provide a valid name, course and level between 100 and 400",
    });
  }

  const newStudent = {
    id: nextId++,
    name: name.trim(),
    course: course.trim(),
    level,
  };
  students.push(newStudent);
  res.status(201).json(newStudent);
});

//Put a student || Update a student
app.put("/students/:id", (req, res) => {
  //Validate Student id
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      error: "Invalid student ID",
    });
  }

  //Find Student
  const student = students.find((s) => s.id === id);

  if (!student) {
    return res.status(404).json({
      err: "Student found",
    });
  }
  //check that atleast one field is provided
  const { name, course, level } = req.body || {};

  if (name === undefined && course === undefined && level === undefined) {
    return res.status(400).json({
      err: "Provide atleat one field to apdate!",
    });
  }
  //Valipdate name if provided
  if (name !== undefined) {
    if (typeof name !== "string" || !name.trim()) {
      return res.status(400).json({
        err: "Name Must  be a non-empty string",
      });
    }
    student.name = name.trim();
  }
  //validate course
  if (course !== undefined) {
    if (typeof course !== "string" || !course.trim()) {
      return res.status(400).json({
        err: "course must be a non-empty string",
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
        err: "Level must be between 100 and 400",
      });
    }
    student.level = level;
  }

  res.status(200).json(student);
});

//Delete a student || Delete a student
app.delete("/students/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const student = students.find((s) => s.id === id);

  if (!student) {
    return res.status(404).json({ error: "Student not found" });
  }
  students = students.filter((s) => s.id !== id);
  res.json({ message: "Student deleted successfully" });
});

//Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
