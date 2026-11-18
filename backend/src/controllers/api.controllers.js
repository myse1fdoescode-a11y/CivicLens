const HttpError = require('../helpers/HttpError')
const findIssueByID = require('../helpers/findIssueByID')
// ? Temporary issue method

class Issue  {
    static issues = [];
    
    constructor (title,description,category) {
        this.id = Issue.issues.length + 1;
        this.title = title;
        this.description = description;
        this.category = category;
        this.status = "Unresolved";
        this.createdAt = new Date().toISOString();
        Issue.issues.push(this)
    }

    resolve(resolveNote=null) {
        const date = new Date().toLocaleString()
        this.status = `Resolved at ${date}`
        if (resolveNote) {
            this.resolveNote = resolveNote
        }
        return this.status
    }

    updateIssue(description,isResolved) {
        if (description) {
            this.description = description
        }
        if (isResolved) {
            this.resolve()
        }
    }
}

const getAllIssues = function(req, res) {
    res.send(Issue.issues) 
}

const getIssueById = function(req, res) {
    const foundIssue = findIssueByID(req,Issue.issues)
    if (!foundIssue) {
        throw new HttpError(404,'Issue not found');
    }
    res.send(foundIssue)
}

const createIssue = function(req, res) {
    const { title, description, category} = req.body
    if (!title || !description || ! category) {
        throw new HttpError(400,"Missing required fields")
    }
    const newIssue = new Issue(title,description,category)
    res.status(200).json({
        message: "Issue created"
    })
}

const updateIssue = function(req, res) {
    const { description, isResolved } = req.body

    const foundIssue = findIssueByID(req,Issue.issues)
    if (!foundIssue) {
        throw new HttpError(404,"Issue not found")
    }
    if (!description && isResolved) {
        throw new HttpError(400,"Missing required fields")
    }
    foundIssue.updateIssue(description,isResolved)
    res.status(200).json({
        message: "Updated issue"
    })

}

const deleteIssue = function(req, res) {
    const foundIssue = findIssueByID(req,Issue.issues)
    if (!foundIssue) {
        throw new HttpError(404,"Issue not found")
    }
    const index = Issue.issues.indexOf(foundIssue)
    Issue.issues.splice(index,1)
    res.status(200).json({
        message: "Issue deleted"
    })

}

module.exports = {
    getAllIssues, 
    getIssueById, 
    createIssue, 
    updateIssue, 
    deleteIssue 
}

/*
    * Need to figure out how 
    * create and update would receive info
    
    ! Answer:
        * Every controller is given access to req and res
*/