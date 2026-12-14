const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");


const Log = sequelize.define(
    'log',
    {
        eventType: {
            type: DataTypes.ENUM('auth','database','server'),
            allowNull: false,
            
        },
        outcome: {
            type: DataTypes.ENUM('success','failure'),
            allowNull: false
        },
        severity: {
            type: DataTypes.ENUM(
                'INFO',
                'WARN',
                'ERROR'
            ),
            allowNull: false
        },
        isResolved: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
            defaultValue: false
        },
        email: {
            type: DataTypes.STRING,
            validate: {
                is: /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/
            },
            allowNull: true  
        },
        message: {
            type: DataTypes.TEXT("tiny")
        },
        userId: {
            type: DataTypes.INTEGER,
            allowNull: true,
            references: {
                model: "users",
                key: "id"
            }
        },
        timestamp: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW
        }
    }
)

module.exports = Log