const mongoose = require('mongoose');
const Student = require('../models/Student');

//handle mongoose errors
const handleError = (error, next) => {
  if(
    error.name === 'validationError' ||
    error.name === 'castError'
  ){
    error.status = 400;
  }
  next(error);
};

//Get All students
const getAllStudents = async(req, res, next) => {
  try{
    const students = await Student.find();
    res.status(200).json({
      count: students.length,
      students
  });
  } catch(error){
    handleError(error, next);

   }
};

//GET STUDENT BY ID
const getStudentById = async(req, res, next) => {

  try{
    const{id} = req.params;
    if(!mongoose.isValidObjectId(id)){
      return res.status(200).json({
        error: 'Invalid student ID'
      });
  }
  const student = await Student.findById(id);
  if(!student){

    return res.status(404).json({
      error: 'Student not found'
    });
  }
  res.status(200).json({student});
  }
  catch(error){
    handleError(error, next);
  }
};

//CREATE A NEW STUDENT
const createStudent = async (req, res, next) => {
    try {
        const { name, course, level } = req.body || {};

        const newStudent = await Student.create({
            name,
            course,
            level
        });

        res.status(201).json({
            message: 'Student created successfully',
            student: newStudent
        });

    } catch (error) {
        handleError(error, next);
    }
};

// UPDATE A STUDENT
const updateStudent = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                error: 'Invalid student ID'
            });
        }

        const { name, course, level } = req.body || {};

        if (
            name === undefined &&
            course === undefined &&
            level === undefined
        ) {
            return res.status(400).json({
                error: 'Provide at least one field to update'
            });
        }

        const updatedStudent = await Student.findByIdAndUpdate(
            id,
            { name, course, level },
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedStudent) {
            return res.status(404).json({
                error: 'Student not found'
            });
        }

        res.status(200).json({
            message: 'Student updated successfully',
            student: updatedStudent
        });

    } catch (error) {
        handleError(error, next);
    }
};

// DELETE A STUDENT
const deleteStudent = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                error: 'Invalid student ID'
            });
        }

        const deletedStudent = await Student.findByIdAndDelete(id);

        if (!deletedStudent) {
            return res.status(404).json({
                error: 'Student not found'
            });
        }

        res.status(200).json({
            message: 'Student deleted successfully'
        });

    } catch (error) {
        handleError(error, next);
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
