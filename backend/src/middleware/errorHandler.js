const errorHandler = function (error,req,res,next) {

    const log = `${message}: ${new Date().toISOString()}`
    console.error(error)
    
    if (!error.status) {
        error.status = 500
        error.message = "Database Error"
    }
    res.status(error.status).json({
        message : error.message
    })
} 

module.exports = errorHandler