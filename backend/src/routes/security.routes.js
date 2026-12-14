const router = require('express').Router()
const { getSecurityStatus, blockUser } = require('../controllers/security.controllers')
const validateId = require('../middleware/validateId')

router.get('/',getSecurityStatus)

router.patch('/blockUser/:id', validateId,blockUser)

module.exports = router