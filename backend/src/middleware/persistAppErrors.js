const classifyConcern = require('../helpers/classifyErrorConcern')
const createLog = require('../helpers/createLog')
const HttpError = require('../helpers/HttpError')

const concerns = {
    auth: new Map(),
    database: new Map(),
    server: new Map(),
}

const maxUnloggedConcerns = 2
const concernExpiration = 20 * 60000

const persistAppConcerns = async function (error,req,_,next) {
    
    const isConcern = classifyConcern(error,req)

    if (!isConcern) {
        return next()
    }
    
    const concernEntries = concerns[error.type]
    const message = `message: ${error.message}\n stack: ${error.stack}`

    if (!(error instanceof HttpError)) {
        await createLog(error.type,false,'ERROR',req.user.email, message,req.user.id)
    }
    const concernByIp = concernEntries.get(req.ip)
    if (!concernByIp) {
        concernEntries.set(req.ip,{
            count: 1,
            lastSeenAt: Date.now(),
            firstSeenAt: Date.now(),
            logged: false
        })
        return
    } else {
        concernByIp.count++;
        concernByIp.lastSeenAt = Date.now;
    }

    if (concernByIp.count > maxUnloggedConcerns && concernByIp.logged === false) {
        await createLog(error.type,false,'WARN',req.email,message,req.user.id)
        concernByIp.logged = true
    }

    // ? Refreshes Concerns
    Object.entries(concerns).forEach(([ _, map ]) => {
        map.forEach((concernEntry, ip) => {
            if (Date.now() - concernEntry.lastSeenAt > concernExpiration ) {
                map.delete(ip)
            }
        })
    })
}

module.exports = persistAppConcerns