const router = require('express').Router()
const {
    getAllIssues, 
    getIssueById, 
    createIssue, 
    updateIssue, 
    deleteIssue 
} = require("../controllers/api.controllers")

router.get('/issues', getAllIssues)
router.get('/issues/:id',getIssueById)

router.post('/issues', createIssue)

router.put('/issues/:id', updateIssue)

router.delete('/issues/:id', deleteIssue)

module.exports = router
