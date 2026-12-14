const HttpError = require("../helpers/HttpError")
const createLog = require("../helpers/createLog")
const findMissing = require("../helpers/findMissing")
const User = require('../models/auth.model')
const bcrypt = require('bcryptjs')
const SALT = Number(process.env.SALT)
const jwt = require('jsonwebtoken')
const JWT_KEY = process.env.JWT_KEY

const register = async function(req,res) {
    const { firstName, lastName, email, password, phone } = req.body
    
    if (!firstName || !email || !password || !phone ) {
        req.missingFields = findMissing({firstName, email, password, phone}) 
        throw new HttpError(400,'Missing required fields')
    }

    const foundByEmail = await User.findOne({where: { email }})
    if (foundByEmail) {
        throw new HttpError(409,'Email already in use')
    }

    const hashedPassword = await bcrypt.hash(password,SALT)

    const newUser = await User.create({
        firstName,
        lastName,
        email,
        password: hashedPassword,
        phone})
    
    const authToken = jwt.sign(
        { userId: newUser.id},
        JWT_KEY,
        { expiresIn: "12h"}
    )
    createLog('auth',true,'INFO',email,'user registered',newUser.id)
    res.status(201).json({
        message: `Account created ${newUser.email}`,
        authToken
    })
}

const login = async function(req,res) {
    const { email, password } = req.body
    if (!email || !password) {
        req.missingFields = findMissing({ email,password })
        throw new HttpError(400,'Missing required fields')
    }

    const foundUser = await User.findOne({where: { email }})
    if (!foundUser) {
        throw new HttpError(401,'Invalid username or password')
    }
    
    const verifyPWD = await bcrypt.compare(password,foundUser.password)
    if (!verifyPWD) {
        throw new HttpError(401,'Invalid username or password')
    }
    
    const authToken = jwt.sign(
        { userId: foundUser.id},
        JWT_KEY,
        { expiresIn: "12h"}
    )

    res.status(200).json({
        message: `${foundUser.email} logged in`,
        authToken
    });
}

module.exports = { register, login }