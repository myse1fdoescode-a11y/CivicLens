class HttpError extends Error {
    constructor(status,message) {
        super(message);
        this.status = status;
        this.code = message;
    }
}

module.exports = HttpError