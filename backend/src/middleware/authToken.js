const jwt = require('jsonwebtoken')
const User = require('../models/auth.model')
const JWT_KEY = process.env.JWT_KEY

const authenticateToken = async function(req,res,next) {
    let authorization = req.headers.authorization

    if (!authorization) {
        return res.status(401).json({
            message: "Auth token required"
        })
    }

    authorization.includes("Bearer")
    ? authorization = authorization.split(" ")[1]
    : authorization

    let payload;

    try {
        payload = jwt.verify(authorization,JWT_KEY)
    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token"
        })
    }

    const foundUser = await User.findByPk(payload.userId)
    if (!foundUser) {
        return res.status(401).json({
            message: "User no longer exists"
        })
    }

    req.user = foundUser
    next()
}

module.exports = authenticateToken