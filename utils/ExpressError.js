class ExpressError extends Error {
    constructor(statusCode , message){
        super(message);   // ⭐ FIXED LINE
        this.statusCode = statusCode;
    }
}

module.exports = ExpressError;
