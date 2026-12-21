const errorHandler = (err, req, res, next) => {

    let statusCode = err.status || 500;
    let message = err.message || 'Internal server Error';

//Handle Mongoose validation error
    if(err.name === 'ValidationError'){
        statusCode = 400;

        message = Object.values(err.errors)
        .map(error => error.message)
        .join(',');
    }

//handle Invalid MongooseDb values
    if(err.name === 'castError'){
        statusCode = 400;
        message = `Invalid value for ${err.path}`;
    }

// Handle duplicate email address
    if(err.code === 11000){
        statusCode = 409;

        message = 'A student with this email already exists';
    }
    res.status(statusCode).json({
        success: false,
        error: message
    });
};

module.exports = errorHandler;