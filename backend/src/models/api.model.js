const sequelize = require('../config/db')
const { DataTypes } = require('sequelize')

const Issue = sequelize.define(
    'issue',
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false
        },
        userId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: "users",
                key: 'id'
            },
            onDelete: "SET NULL"
        },
        title: {
            type: DataTypes.STRING(50),
            allowNull: false
        },
        description: {
            type: DataTypes.STRING,
            allowNull: false
        },
        resolveNote: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        category: {
            type: DataTypes.ENUM(
                "infrastructure",
                "debris",
                'safety hazards',
                'public property'
            ),
            allowNull: false
        },
        status: {
            type: DataTypes.ENUM(
                'unresolved',
                'in progress',
                'resolved'
            ),
            allowNull: false,
            defaultValue: "unresolved"
        },
        votes: {
            type: DataTypes.BIGINT,
            allowNull: false,
            defaultValue: 0
        },
        createdAt: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW
        }
    }
)

module.exports = Issue