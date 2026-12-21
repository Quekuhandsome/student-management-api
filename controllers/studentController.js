const mongoose = require('mongoose');
const Student = require('../models/Student');


//Get All students
const getAllStudents = async(req, res, next) => {
  try{
    const students = await Student.find();
    res.status(200).json({
      count: students.length,
      students
  });
  } catch (error) {
    next(error);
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
  catch (error) {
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
            level
        });

        res.status(201).json({
            message: 'Student created successfully',
            student: newStudent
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
                error: 'Invalid student ID'
            });
        }

        const { name, email, course, level } = req.body || {};

        const updateData = {};

        if(name !== undefined) updateData.name = name;
        if(email !== undefined) updateData.email = email;
        if(course !== undefined) updateData.course = course;
        if(level !== undefined) updateData.level = level;

         if (Object.keys(updateData).length === 0) {
            return res.status(400).json({
                error: 'Provide at least one field to update'
            });
        }

         const updatedStudent = await Student.findByIdAndUpdate(
            id,
            updateData,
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
        next(error);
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
