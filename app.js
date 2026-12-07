require('dotenv').config();

const express = require('express');

const app = express();

const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Home route
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Welcome to Student Management API'
    });
});

// Student routes
const studentRoutes = require('./routes/studentRoutes');

app.use('/students', studentRoutes);

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});