const mongoose = require("mongoose");
const Student = require("../models/Student");

//Get All students
const getAllStudents = async (req, res, next) => {
  try {
    //Get query parameters fro URL
    const {
        search,
        course,
        level,
        page = 1,
        limit = 10,
        sort = 'createdAt',
        order = 'desc'
    } = req.query;
    
    //convert pagination value from string to number
    const currentPage = Number(page);
    const pageLimit = Number(limit);



    //Validate Pagination values

    if(
        !Number.isInteger(currentPage)||
        !Number.isInteger(pageLimit) ||
        currentPage < 1 || 
        pageLimit < 1  ||
        pageLimit > 100
      ) {

        return  res.status(400).json({
          error: 'Page must be a positive integer and limit must be between 1 and 100'
        });
    }

    //only allow approved sort fields to be  sorted

    const allowedSortFields = [
      'name',
      'course',
      'level',
      'createdAt',
    ];

    if (!allowedSortFields.includes(sort)) {
    return res.status(400).json({
        error: 'Invalid sort field'
    });
}

// Validate sort order
if (!['asc', 'desc'].includes(order)) {
    return res.status(400).json({
        error: 'Order must be asc or desc'
    });
}

const sortDirection = order === 'asc' ? 1 : -1;

const sortOptions = {
    [sort]: sortDirection,
    _id: sortDirection
};

    //create an empty filter object
    const filter = {};

    //search student by name
    if (search){
      const safeSearch = search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      
      filter.name = {
        $regex: safeSearch,
        $options: 'i'
      };
    
    }

    //Filter students by course

    if(course){
      const safeCourse = course.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

      filter.course = {
        $regex: `^${safeCourse}$`,
        $options: 'i'
      }
    }

  //Filter students by level
  if (level !== undefined) {
            const studentLevel = Number(level);

            if (
                !Number.isInteger(studentLevel) ||
                studentLevel < 100 ||
                studentLevel > 400
            ) {
                return res.status(400).json({
                    error: 'Level must be a whole number between 100 and 400'
              });
        }

        filter.level = studentLevel;
  }

  //calculate how many records to skip
  const skip = (currentPage - 1) * pageLimit;


  //retrieve students and count matching records
  const students = await Student.find(filter)
      .sort({createdAt: -1})
      .skip(skip)
      .limit(pageLimit);

  const totalStudents = await Student.countDocuments(filter);
  const totalPages = Math.ceil(totalStudents / pageLimit);

  const hasNextPage = currentPage < totalPages;
  const hasPreviousPage = currentPage > 1;

  const nextPage = hasNextPage ? currentPage + 1 : null;
  const previousPage = hasPreviousPage ? currentPage - 1 : null;

  const firstRecord = totalStudents === 0
  ? null
  : skip + 1;
  const lastRecord = skip + students.length;

  //Return the response
  res.status(200).json({
    success: true,
    count: students.length,

    pagination: {
      totalStudents,
      totalPages,
      currentPage,
      pageLimit,

      hasNextPage,
      hasPreviousPage,

      nextPage,
      previousPage,

      firstRecord,
      lastRecord 
    },

    sorting:{
      sort,
      order
    },

    filter:{
      search: search || null,
      course: course || null,
      level: level || null
    },
    
    students
  });
  } catch (error) {
    next(error);
  }
};

//GET STUDENT BY ID
const getStudentById = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        error: "Invalid student ID",
      });
    }
    const student = await Student.findById(id);
    if (!student) {
      return res.status(404).json({
        error: "Student not found",
      });
    }
    res.status(200).json({ student });
  } catch (error) {
    next(error);
  }
};

//CREATE A NEW STUDENT
const createStudent = async (req, res, next) => {
  try {
    const { name, email, course, level } = req.body || {};

    const newStudent = await Student.create({
      name,
      email,
      course,
      level,
    });

    res.status(201).json({
      message: "Student created successfully",
      student: newStudent,
    });
  } catch (error) {
    next(error);
  }
};

// UPDATE A STUDENT
const updateStudent = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        error: "Invalid student ID",
      });
    }

    const { name, email, course, level } = req.body || {};

    const updateData = {};

    if (name !== undefined) updateData.name = name;
    if (email !== undefined) updateData.email = email;
    if (course !== undefined) updateData.course = course;
    if (level !== undefined) updateData.level = level;

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({
        error: "Provide at least one field to update",
      });
    }

    const updatedStudent = await Student.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });

    if (!updatedStudent) {
      return res.status(404).json({
        error: "Student not found",
      });
    }

    res.status(200).json({
      message: "Student updated successfully",
      student: updatedStudent,
    });
  } catch (error) {
    next(error);
  }
};

// DELETE A STUDENT
const deleteStudent = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        error: "Invalid student ID",
      });
    }

    const deletedStudent = await Student.findByIdAndDelete(id);

    if (!deletedStudent) {
      return res.status(404).json({
        error: "Student not found",
      });
    }

    res.status(200).json({
      message: "Student deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

//Export the controller functions
module.exports = {
  getAllStudents,
  getStudentById,
  updateStudent,
  createStudent,
  deleteStudent,
};
