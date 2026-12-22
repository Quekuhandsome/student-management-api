const mongoose = require('mongoose');

//Define Schema 
const studentSchema = new mongoose.Schema({

    name: {
        type: String,
        required:[true, 'Student name is required'],
        trim: true,
        minlength: [2, 'Name must contain atleast 2 Character'],
        maxlength: [60, 'Name cannot exceed 60 characters']
    },
    email:{
        type: String,
        required: [true,'Student email is required'],
        trim: true,
        lowercase: true,
        match: [
            /^\S+@\S+\.\S+$/, 'Please provide a valid email address'],
        unique: true,
        sparse: true,
    },
    course: {
        type: String,
        required: [true, 'Courese is required'],
        trim:true
    },

    level: {
        type: Number,
        required: [true, 'Student level must be provided'],
        min: [100, 'Level cannot be below 100'],
        max: [400, 'Level cannot exceed 400'],
        validate: {
            validator: Number.isInteger,
            message: 'Level must be a whole number'
        }
    }

},{
    timestamps: true
});

//create the student model
const Student =  mongoose.model('Student',studentSchema);

module.exports = Student;