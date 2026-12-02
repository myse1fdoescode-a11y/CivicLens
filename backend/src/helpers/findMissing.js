const findMissing = function (allValues) {
    const missingValues = [] 
    Object.keys(allValues).forEach(key => {
        if (!allValues[key]) {
            missingValues.push(key)
        }
    })
    return missingValues
}

module.exports = findMissing