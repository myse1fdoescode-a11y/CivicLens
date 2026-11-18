const errorHandler = function (error,req,res,next) {

    const message = error.message
    const log = `${message}: ${new Date().toISOString()}`
    console.log(log)
    
    res.status(error.status).json({
        message : error.message
    })
} 

module.exports = errorHandler