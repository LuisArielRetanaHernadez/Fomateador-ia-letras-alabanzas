class BaseError extends Error {
    constructor(message, statusCode, status) {
        super(message);
        this.statusCode = statusCode;
        this.status = status;
    }
}



export class NotFountError extends BaseError {
    constructor(message = "Resource not found") {
        super(message, 404, "NotFound")
    }
}

export class ConflictError extends BaseError {
    constructor(message = "Conflict") {
        super(message, 409, "conflict");
    }
}

export class InternalServerError extends BaseError {
    constructor(message = "Internal Server Error") {
        super(message, 500, "error");
    }
}
