const HttpError = require('../helpers/HttpError');
const User = require('../models/auth.model');
const Log = require('../models/log.model')

const getSecurityStatus = async function (req,res) {
    const errorLogs = await Log.findAll({ where: { severity: 'ERROR', isResolved: false }});
    const errNum = errorLogs.length

    const warnLogs = await Log.findAll({ 
        where: { severity: 'WARN' }, 
        order: [["createdAt","DESC"]]
    });

    const securityMessage = errNum ? `${errNum} fatal errors` : 'No errors'
    const response = { message: securityMessage }
    
    if (warnLogs.length) {
        response.warnings = {
            count: warnLogs.length,
            recents: warnLogs.slice(0,8)
        }
    }
    res.status(200).json(response)
}
// ! Test this Next
const blockUser = async function (req,res) {
    const { id } = req.params
    const foundUser = await User.findByPk(id)
    
    if (!foundUser) {
        throw new HttpError(404,'User not found')
    }
    await foundUser.update({ isBlocked: true })

    res.status(200).json({
        message: "User blocked"
    })

}

module.exports = { getSecurityStatus, blockUser }