require('dotenv').config()
const express = require("express")
const cors = require('cors')
const app = express()

const db = require('./config/db')

const PORT = process.env.PORT
const HOST = process.env.HOST

const apiRoutes = require('./routes/api.routes')
const authRoutes = require('./routes/auth.routes')
const adminRoutes = require('./routes/security.routes')

const errorHandler = require('./middleware/errorHandler')
const persistAppErrors = require('./middleware/persistAppErrors')
const rateLimiter = require('./middleware/rateLimeter')
const authToken = require("./middleware/authToken")
const authRole = require('./middleware/auth.role')

app.use(rateLimiter)
app.use(express.json())
app.use(cors({ origin: "https://localhost:3000"}))
app.use(authRoutes)
app.use(authToken,authRole('admin','user'), apiRoutes)
app.use('/security',authRole('admin'),adminRoutes)
app.use(errorHandler)
app.use(persistAppErrors)

const startServer = async function () {
    try {
        await db.authenticate()
        await db.sync()
        console.log("[db] connected & synced")

        console.log(`[server] running on ${HOST}:${PORT}`)
    } catch (error) {
        console.log(error)
    }
}
app.listen(PORT,HOST,startServer)