// Error handling middleware
const errorHandler = (err, req, res, next) => {
    console.error('Error:', err);

    // Default error
    let error = {
        success: false,
        message: err.message || 'Server Error',
        statusCode: err.statusCode || 500
    };

    // MySQL errors
    if (err.code === 'ER_DUP_ENTRY') {
        error.message = 'Duplicate entry. Resource already exists.';
        error.statusCode = 400;
    }

    if (err.code === 'ER_NO_REFERENCED_ROW_2') {
        error.message = 'Referenced resource not found.';
        error.statusCode = 404;
    }

    // Validation errors
    if (err.name === 'ValidationError') {
        error.message = Object.values(err.errors).map(e => e.message).join(', ');
        error.statusCode = 400;
    }

    // Send error response
    res.status(error.statusCode).json({
        success: error.success,
        message: error.message,
        ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
    });
};

// 404 handler
const notFound = (req, res, next) => {
    const error = new Error(`Route not found - ${req.originalUrl}`);
    error.statusCode = 404;
    next(error);
};

module.exports = { errorHandler, notFound };
