const { BaseError } = require('sequelize')
const HttpError = require('../helpers/HttpError')

const concernTypes = ['server','database','auth']
const classifyErrorConcern = function(error,req) {

    if (!(error instanceof HttpError)) {
        if (error instanceof BaseError) {
            error.type = concernTypes[1]
        } else {
            error.type = concernTypes[0]
        }
    } 
    if (error.status === 403) {
        error.type = concernTypes[0]
    }
    if ([401,409,422].includes(error.status)) {
        if (req.url.includes('/register') || req.url.includes('/login')) {
            error.type = concernTypes[2]
        } else {
            error.type = concernTypes[1]
        }
    }
    console.log(`is concern = ${Boolean(error.type)}`)
    return Boolean(error.type)
}

// * If it returns true but the error is not an instance of
// * HttpError then an 'ERROR' log should be created

module.exports = classifyErrorConcern