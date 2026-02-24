
export class HttpError extends Error {
    constructor(success, message, code) {
        super(message)
        this.success = success;
        this.message = message;
        this.code = code

        this.errorMessage = {
            success: this.success,
            message: this.message,
            code: this.code
        }
    }


}