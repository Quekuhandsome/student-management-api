const mongoose = require('mongoose')

//Define Schema 
const studentSchema = new mongoose.Schema({

    name: {
        type: String,
        required:[true, 'Student name is required'],
        trim: true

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
        max: [400, 'Level cannot exceed 400']
    }

},{
    timestamps: true
});

//create the student model
const student =  mongoose.model('Student',studentSchema);

module.exports = student;