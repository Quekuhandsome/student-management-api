const notFound = (req, res, next) => {
    const error = new Error(
        `Route Not Found - ${req.originalUrl}`

    );
     
    error.status = 401;

    next(error);

}

module.exports = notFound;