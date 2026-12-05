const router = require('express').Router()
const authRole = require('../middleware/auth.role')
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

router.get('/issues',authRole('user','admin'), getAllIssues)
router.get('/issues/user/:id',authRole('user','admin'), validateId,getIssuesByUser)
router.get('/issues/id/:id',authRole('user','admin'), validateId,getIssueByPK)

router.post('/issues', authRole('user','admin'), createIssue)
router.post('/issues/vote/:id', authRole('user','admin'),validateId,addVote)

router.put('/issues/:id', authRole('user','admin'), validateId, updateIssue)

router.delete('/issues/vote/:id', authRole('user','admin'), validateId, deleteVote)
router.delete('/issues/:id',authRole('user','admin'), validateId, deleteIssue)

module.exports = router