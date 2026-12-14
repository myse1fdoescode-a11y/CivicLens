const HttpError = require("../helpers/HttpError")

const denyBlockedUser = function(req,_,next) {
    if (req.user.isBlocked) {
        throw new HttpError(403,"Blocked service")
    }

    next()
}

module.exports = denyBlockedUser