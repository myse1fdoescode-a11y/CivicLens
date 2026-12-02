const requests = {}

const rateLimiter = function (req,res,next) {
    const ip = req.ip
    const now = Date.now()

    if (!requests[ip]) {
        requests[ip] = {
            count: 1,
            startTime: now
        }
        return next()
    }

    requests[ip].count++

    if (now - requests[ip].startTime > 10000) {
        requests[ip] = {
            count: 1,
            startTime: now
        }
    }

    if (requests[ip].count > 3) {
        return res.status(409).json({
            message: "Too many requests"
        })
    }

    next()
}

module.exports = rateLimiter