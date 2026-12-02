const router = require('express').Router()
const {
    getAllIssues,
    getIssuesByUser,
    getIssueByPK, 
    createIssue, 
    updateIssue, 
    deleteIssue 
} = require("../controllers/api.controllers")

router.get('/issues', getAllIssues)
router.get('/issues/user/:id',getIssuesByUser)
router.get('/issues/id/:id',getIssueByPK)

router.post('/issues', createIssue)

router.put('/issues/:id', updateIssue)

router.delete('/issues/:id', deleteIssue)

module.exports = router