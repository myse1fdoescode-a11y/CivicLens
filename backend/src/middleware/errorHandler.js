const { Sequelize } = require('sequelize')
const createLog = require("../helpers/createLog")
const classifyConcern = require('../helpers/classifyErrorConcern')
const HttpError = require('../helpers/HttpError')

const errorHandler = async function (error,req,res,next) {
    console.error(error)
    
    let status = 500
    let message = 'Internal Error'        
    
    if (error instanceof HttpError){
        if (error.status === 400) {
            res.status(error.status).json({
                message: error.message,
                missingFields: req.missingFields
            })
            return next(error)
        }
        status = error.status
        message = error.message

    } else if (
        error instanceof Sequelize.ValidationError || 
        error instanceof Sequelize.UniqueConstraintError
    ) {
        const stack = error.stack
        error = new HttpError(422,'Invalid data entered')
        error.stack = stack
        status = error.status
        message = error.message
    } 

    res.status(status).json({
        message : message
    })
    
    next(error)
} 

module.exports = errorHandler