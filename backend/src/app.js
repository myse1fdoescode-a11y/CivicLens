require('dotenv').config()
const express = require("express")
const cors = require('cors')
const app = express()
const apiRoutes = require('./routes/api.routes')
const errorHandler = require('./middleware/errorHandler')

const PORT = process.env.PORT
const HOST = process.env.HOST

app.use(express.json())
app.use(cors({ origin: "https://localhost:4000"}))
app.use(apiRoutes)
app.use(errorHandler)

app.listen(PORT,HOST, () => {
    try {
        console.log(`[server] running on ${HOST}:${PORT}`)
    } catch (error) {
        console.log(error)
    }
})