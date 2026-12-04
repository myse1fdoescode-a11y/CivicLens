const sequelize = require("../config/db");
const { DataTypes } = require('sequelize')

const IssueVote = sequelize.define(
    'issueVote',
    {
        issueId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: { model: 'issues'},
            onDelete: 'CASCADE'
        },
        userId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: { model: 'users'},
            onDelete: 'CASCADE'
        },
    },
    {
        indexes: [
            {
                unique: true,
                fields: ['issueId','userId']
            }
        ]
    }
)

module.exports = IssueVote