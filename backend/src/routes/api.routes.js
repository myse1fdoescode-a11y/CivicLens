const router = require('express').Router()

const authRole = require('../middleware/auth.role')
const denyBlockedUser = require('../middleware/denyBlockedUser')
const validateId = require("../middleware/validateId")

const {
    getAllIssues,
    getIssuesByUser,
    getIssueByPK, 
    createIssue, 
    updateIssue, 
    deleteIssue,
    addVote,
    deleteVote 
} = require("../controllers/api.controllers")

router.get('/issues', getAllIssues)
router.get('/issues/user/:id', validateId,getIssuesByUser)
router.get('/issues/id/:id', validateId,getIssueByPK)

router.post('/issues', denyBlockedUser,createIssue)
router.post('/issues/vote/:id', validateId,addVote)

router.put('/issues/:id', denyBlockedUser, validateId, updateIssue)

router.delete('/issues/vote/:id', validateId, deleteVote)
router.delete('/issues/:id', validateId, deleteIssue)

module.exports = router