const findIssueByID = function (req,issues) {
    const { id } = req.params

    return issues.find(issue => issue.id === Number(id))
}

module.exports = findIssueByID