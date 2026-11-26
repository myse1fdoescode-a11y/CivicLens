const HttpError = require('../helpers/HttpError')
const Issue = require('../models/api.model')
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
    const issues = await Issue.findAll()
    res.status(201).send(issues)
}

const getIssueByPK = async function(req, res) {
    const { id } = req.params
    const foundIssue = await Issue.findByPk(id)
    if (!foundIssue) {
        throw new HttpError(404,'Issue not found');
    }
    res.status(200).send(foundIssue)
}

const createIssue = async function(req, res) {
    console.log("Create issue controller hit")
    const { title, description, category} = req.body
    if (!title || !description || !category) {
        throw new HttpError(400,"Missing required fields")
    }
    
    const newIssue = await Issue.create({title,description,category});
    
    res.status(200).json({
        message: "Issue created",
        title: newIssue.title
    })
}

/* 
TODO: 
    * Find out how to use model.update with sequalize
    * create helper function similar to class function above
    
    ! Answer
    * after retreiving an instance you can use the .update() method on the instance
    * the same as .create():
        * the objects you specify must match with the column names by name.
        * Only the objects specified will be added
*/
const updateIssue = async function(req, res) {
    const { description, status, resolveNote } = req.body;
    const { id } = req.params
    const foundIssue = await Issue.findByPk(id);
    
    if (!foundIssue) {
        throw new HttpError(404,"Issue not found");
    }
    if (!description && !status) {
        throw new HttpError(400,"Missing required fields");
    }

    if (description) foundIssue.description = description
    
    if (status) {
        if (!Issue.getAttributes().status.values.includes(status)) {
            throw new HttpError(400,"Invalid status")
        }

        foundIssue.status = status
        
        if (status === Issue.getAttributes().status.values[2] && resolveNote) {
            foundIssue.resolveNote = resolveNote
        }
    } 
    await foundIssue.save();
    
    res.status(200).json({
        message: "Updated issue"
    });

}

const deleteIssue = async function(req, res) {
    const { id } = req.params
    const foundIssue = await Issue.findByPk(id)
    if (!foundIssue) {
        throw new HttpError(404,"Issue not found");
    }
    await foundIssue.destroy();
    res.status(200).json({
        message: "Issue deleted"  
    })

}

module.exports = {
    getAllIssues, 
    getIssueByPK, 
    createIssue, 
    updateIssue, 
    deleteIssue 
}