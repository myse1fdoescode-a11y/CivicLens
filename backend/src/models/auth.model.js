const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");


const User = sequelize.define(
    'user',
    {
        firstName: {
            type: DataTypes.STRING(50),
            allowNull: false,
            validate : {
                is: /^[a-zA-Z]+(?:-[a-zA-Z]+)*$/
            }
        },
        lastName: {
            type: DataTypes.STRING(50),
            allowNull: true,
            validate : {
                is: /^[a-zA-Z]+(?:-[a-zA-Z]+)*$/
            }
        },
        email: {
            type: DataTypes.STRING(100),
            allowNull: false,
            validate: {
                is: /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/
            }
        },
        password: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                min: 10,
                max: 100
            }
        },
        phone: {
            type: DataTypes.BIGINT,
            allowNull: false,
            validate: {
                min: 8,
                max: 15
            }
        }
    }
)
module.exports = User