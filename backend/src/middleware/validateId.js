const HttpError = require("../helpers/HttpError")

const validateId = function(req,res,next) {
    const id = Number(req.params.id)
    console.log(`Went through validateId ${id}`)
    if ( !Number.isInteger(id) || !id > 0 ) {
        throw new HttpError(400,"Invalid id")    
    }
    next()
}

module.exports = validateId