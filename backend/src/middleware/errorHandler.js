const errorHandler = function (error,req,res,next) {
    console.error(error)
    
    if (!error.status) {
        error.status = 500
        error.message = "Internal Error"
    }
    if (error.status === 400) {
        return res.status(error.status).json({
            message: error.message,
            missingFields: req.missingFields
        })
    }

    res.status(error.status).json({
        message : error.message
    })
} 

module.exports = errorHandler