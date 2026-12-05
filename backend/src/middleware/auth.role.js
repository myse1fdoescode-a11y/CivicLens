const HttpError = require("../helpers/HttpError")

const authRole = function(...allowedRoles) {
    return (req,_,next) => {
        if (!allowedRoles.includes(req.user.role)) {
            throw new HttpError(403,"Forbidden")
        }

        next();
    }
}

module.exports = authRole