const HttpError = require("./HttpError")

const validateId = function(idValue) {
    const id = Number(idValue)

    if ( !Number.isInteger(id) || !id > 0 ) {
        throw new HttpError(400,"Invalid id")    
    }
    
}

module.exports = validateId