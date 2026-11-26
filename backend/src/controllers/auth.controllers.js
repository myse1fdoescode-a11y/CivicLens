const HttpError = require("../helpers/HttpError")
const User = require('../models/auth.model')

const register = async function(req,res) {
    const { firstName, lastName, email, password, phone } = req.body
    if (!firstName || !email || !password || !phone ) {
        throw new HttpError(400,"Missing required fields")
    }
    const foundByEmail = await User.findOne({
        where: {email: email}
    })
    if (foundByEmail) {
        throw new HttpError(409,"User already exists")
    }

    const newUser = await User.create({firstName,lastName,email,password,phone})
    res.status(201).json({
        message: "Account created",
        userName: newUser.firstName
    })
}

const login = async function(req,res) {
    const { email, password } = req.body
    if (!email || !password) {
        throw new HttpError(400,"Missing required fields")
    }

    const foundUser = User.findOne({
        where: {
            email: email,
            password: password
        }
    })
    let message;
    let statusCode;
    if (foundUser) {
        message = "Logged in"
        statusCode = 200
    } else {
        message = "User not found"
        statusCode = 404
    }
    res.status(statusCode).json({
        message: message
    })
}

module.exports = { register, login }