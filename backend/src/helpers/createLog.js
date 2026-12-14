const { Model } = require('sequelize')
const Log = require('../models/log.model')
const HttpError = require('./HttpError')

const createLog = async function(eventType, isSuccess, severity, email=null, message, userId=null) {
    const outcome = isSuccess ? 'success' : 'failure'
    try {
        const newLog = await Log.create({ 
            eventType : eventType, 
            outcome,
            severity: severity, 
            email: email, 
            message: message, 
            userId: userId 
        })

    } catch (error) {
        console.log(`unable to write to log - Type: ${eventType}`)
        throw error
    }
}

module.exports = createLog