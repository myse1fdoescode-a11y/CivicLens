const { Sequelize } = require('sequelize')

const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PWD,
    {
        host: process.env.DB_HOST,
        port: Number(process.env.DB_PORT),
        dialect:"postgres",
        logging: console.log
    }
)

module.exports = sequelize