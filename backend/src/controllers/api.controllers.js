const HttpError = require('../helpers/HttpError')
const findMissing = require("../helpers/findMissing")
const { Op } = require('sequelize')
const Issue = require('../models/api.Issue.model')
const Vote = require('../models/api.IssueVote.model')
// ? Temporary issue method

// Initial mock-database
/*class Issue  {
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

    resolve(resolveNote) {
        const date = new Date().toLocaleString()
        this.status = `Resolved at ${date}`
        if (resolveNote) {
            this.resolveNote = resolveNote
        }
        return this.status
    }

    updateIssue(description,isResolved,resolveNote) {
        if (description) {
            this.description = description
        }
        if (isResolved) {
            this.resolve(resolveNote)
        }
    }
}*/

const getAllIssues = async function(req, res) {
    let issues = await Issue.findAll()
    const issueIds = issues.map(issue => issue.id)
    const votes = await Vote.findAll({
        where: {
            issueId: { [Op.in]: issueIds},
            userId: req.user.id
        },
        attributes: ['issueId']
    })
    const votedIssueIds = new Set(votes.map(vote => vote.issueId));

    issues = issues.map(issue => ({
        ...issue.get({ plain: true}),
        hasVoted: votedIssueIds.has(issue.id)
    }))

    res.status(200).send(issues)
}

const getIssueByPK = async function(req, res) {
    const { id } = req.params
    
    const foundIssue = await Issue.findByPk(id)
    if (!foundIssue) {
        throw new HttpError(404,'Issue not found');
    }
    const foundVote = await Vote.findOne({ where: { userId: req.user.id, issueId: foundIssue.id }})

    res.status(200).json({
        ...foundIssue.get({ plain: true }),
        hasVoted: Boolean(foundVote)
    })
}

const getIssuesByUser = async function(req,res) {
    const userId = req.params.id

    let issuesByUser = await Issue.findAll({where: { userId }})
    if (!issuesByUser.length) {
        throw new HttpError(404,"No issues available for this user")
    }
    const issueIds = issuesByUser.map(issue => issue.id)
    const votes = await Vote.findAll({
        where: {
            issueId: {[Op.in] : issueIds},
            userId: req.user.id
        },
        attributes: ['issueId']
    })
    
    const votedIssueIds = new Set(votes.map(vote => vote.issueId))

    issuesByUser = issuesByUser.map(issue => ({
        ...issue.get({ plain: true }),
        hasVoted: Boolean(votedIssueIds.has(issue.id))
    }))

    return res.status(200).send(issuesByUser)
}

const createIssue = async function(req, res) {
    const { title, description, category} = req.body
    if (!title || !description || !category) {
        req.missingFields = findMissing({ title, description, category })
        throw new HttpError(400,"Missing required fields")
    }
    const userId = req.user.id

    const newIssue = await Issue.create({title,description,category,userId});
    
    res.status(200).json({
        message: `Issue created. ${newIssue.category}`
    })
}

const updateIssue = async function(req, res) {
    console.log(req.user)
    const { description, status, resolveNote } = req.body;
    const { id } = req.params
    const foundIssue = await Issue.findByPk(id);
    
    if (!foundIssue) {
        throw new HttpError(404,"Issue not found");
    }

    const userId = req.user.id 
    if (foundIssue.userId != userId && req.user.role !== 'admin') {
        throw new HttpError(403,"Forbidden")
    }

    if (!description && !status) {
        req.missingFields = findMissing({ description, status })
        throw new HttpError(400,"Missing required fields");
    }

    if (description) foundIssue.description = description
    
    if (status) {
        if (!Issue.getAttributes().status.values.includes(status)) {
            throw new HttpError(422,"Invalid status")
        }

        foundIssue.status = status
        
        if (status === Issue.getAttributes().status.values[2] && resolveNote) {
            foundIssue.resolveNote = resolveNote
        }
    }

    await foundIssue.save();
    
    res.status(200).json({
        message: `Updated issue. ${foundIssue.status}`
    });

}

const deleteIssue = async function(req, res) {
    const { id } = req.params
    
    const foundIssue = await Issue.findByPk(id)
    if (!foundIssue) {
        throw new HttpError(404,"Issue not found");
    }

    const userId = req.user.id 
    if (foundIssue.userId != userId && req.user.role !== 'admin') {
        throw new HttpError(403,"Forbidden")
    }


    await foundIssue.destroy();
    
    res.status(200).json({
        message: "Issue deleted"  
    })

}

const addVote = async function (req,res) {
    const issueId = req.params.id
    const foundIssue = await Issue.findByPk(issueId)
    if (!foundIssue) {
        throw new HttpError(404,"Issue not found")
    }
    const userId = req.user.id
    const foundVote = await Vote.findOne({ where: { userId, issueId }})
    if (foundVote) {
        throw new HttpError(409,"Vote conflict")
    }
    
    const newVote = await Vote.create({ issueId,userId })
    res.status(201).json({
        message: "added vote",
        votedOn: foundIssue.id
    })
}

const deleteVote = async function(req,res) {
    const issueId = req.params.id
    const foundIssue = Issue.findByPk(issueId)
    if (!foundIssue) {
        throw new HttpError(404,"Issue not Found")
    }
    const foundVote = await Vote.findOne({ where: { issueId, userId: req.user.id } })
    if (!foundVote) {
        throw new HttpError(404,"Vote does not exist")
    }
    await foundVote.destroy(foundVote)
    res.status(200).json({
        message: "Vote deleted"
    })
}
module.exports = {
    getAllIssues,
    getIssuesByUser,
    getIssueByPK, 
    createIssue, 
    updateIssue, 
    deleteIssue,
    addVote,
    deleteVote 
}