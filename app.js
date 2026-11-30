require('dotenv').config();
const express = require('express');

const app =express();
const PORT = process.env.PORT || 3000;

//Middleware
app.use(express.json());

//Home Route 
app.get('/',(req ,res)=>{
    res.status(200).json({
        message: 'Welcome to Student Management API'
    })
})
//In-memory database
let students = [
    {
        id: 1,
        name: 'John Mensah',
        course: 'Computer Science',
        level: 200
    },
    {
        id: 2,
        name: 'Ama Serwaa',
        course: 'Information Technology',
        level: 300
    }
];
 let nextId = 3;

//Get all students || Retrieve all students
app.get('/students',(req, res)=> {
    res.json(students);
});

//Get Student by ID || Reyrieve One student
app.get('/students/:id',(req, res) => {
    const id = parseInt(req.params.id);
    const student = students.find(s => s.id === id);

if(!student){
    return res.status(404).json({
        error: "Student not found"
    });
}
res.json(student);
});

//Post a new student || Create a new student
app.post('/students', (req, res)=> {
    const {name, course, level} = req.body;

    //Basic Validation
    if(!name || !course || !level){
        return res.status(400).json({
            error: 'Name, course, and level are required'});
    }
    else if (name === "" || course === "" || level === "" || level < 100 || level > 400 ){
        return res.status(400).json({
            error: 'Invalid input. Please provide valid name, course, and level (100-400)'});
    }  
    
    
    const newStudent = {
        id: nextId++,
        name,
        course,
        level
    };
    students.push(newStudent);
    res.status(201).json(newStudent);
});


//Put a student || Update a student
app.put('/students/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const student = students.find(s => s.id === id);

    if(!student){
        return res.status(404).json({error : 'Student not found'});
    }
    const {name, course, level} = req.body;
    if(name) student.name = name;
    if(course) student.course = course;
    if(level) student.level = level;
    res.json(student);
});
    

//Delete a student || Delete a student
app.delete('/students/:id',(req , res)=>{
    const id = parseInt(req.params.id);
    const student = students.find(s => s.id === id);

    if(!student){
        return res.status(404).json({error : 'Student not found'});
    }
    students = students.filter(s => s.id !== id);
    res.json({message: 'Student deleted successfully'});
});


//Start server
app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
});