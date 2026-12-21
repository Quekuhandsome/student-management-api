require('dotenv').config();

const express = require('express');
const app = express();

const connectDB = require('./config/db')
const requestLogger = require('./middleware/requestLogger')
const errorHandler = require('./middleware/errorHandler')
const notFound = require('./middleware/notFound')

// Student routes
const studentRoutes = require('./routes/studentRoutes');

const PORT = process.env.PORT || 3000;


// Built-in Middleware
app.use(express.json());

//custom Middleware
app.use(requestLogger);

//student routes
app.use('/students', studentRoutes);

// Home route
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Welcome to Student Management API'
    });
});



//handle 404 errors for undefined routes
app.use(notFound);

//Centralized error handler
app.use(errorHandler);




// Start server
const startServer = async() => {

    await connectDB();

    app.listen(PORT, ()=>{
        console.log(`Server is running on port ${PORT}`);
    });
};

startServer().catch((error) => {
    console.error('Application startup failed:', error);
    process.exit(1);
});;