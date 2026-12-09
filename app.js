require('dotenv').config();

const express = require('express');

const app = express();
const requestLogger = require('./middleware/requestLogger')
const errorHandler = require('./middleware/errorhandler')
const notFound = require('./middleware/notFound')

// Student routes
const studentRoutes = require('./routes/studentRoutes');

const PORT = process.env.PORT || 3000;


// Built-in Middleware
app.use(express.json());

//custom Middleware
app.use(requestLogger);
app.use('/students', studentRoutes);
app.use(notFound);
app.use(errorHandler);


// Home route
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Welcome to Student Management API'
    });
});





// Start server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});