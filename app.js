const express = require('express');
const dotenv = require('dotenv');
dotenv.config();
const cors = require('cors');
const helmet = require('helmet');
const {rateLimit} = require('express-rate-limit');

const connectDB = require('./config/db')
const requestLogger = require('./middleware/requestLogger')
const notFound = require('./middleware/notFound')
const errorHandler = require('./middleware/errorHandler')

// Student routes
const studentRoutes = require('./routes/studentRoutes');


const app = express();
const PORT = process.env.PORT || 3000;
//header security middleware,
app.use(helmet());

// cors configuration
app.use(cors({
    origin: process.env.CLIENT_URL,
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowheaders: ['Content-Type', 'Authorization']
}));

const limiter = rateLimit({
    windowsMs: 15 * 60 * 1000, // 15 minutes
    limit: 100, // limit each IP to 100 requests per windowMs
    standardHeaders: 'draft-8', // Return rate limit info in the `RateLimit-*` headers
    legacyHeaders: false, // Disable the `X-RateLimit-*` headers
    message: {
        success: false,
        error: 'Too many requests from this IP, please try again after 15 minutes.'
    }
});
app.use(limiter);

//Parse incoming JSON requests
app.use(express.json());

//custom Middleware
app.use(requestLogger);


// Home route
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Welcome to Student Management API'
    });
});

//student routes
app.use('/students', studentRoutes);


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