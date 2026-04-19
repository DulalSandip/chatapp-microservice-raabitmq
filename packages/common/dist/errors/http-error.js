// function HttpError(
//   statusCode: number,
//   message: string,
//   details?: Record<string, unknown>,
// ) {
//   const error = new Error(message) as any;
//   error.statusCode = statusCode;
//   error.message = message;
//   error.details = details;
//   return error;
// }
export class HttpError extends Error {
    statusCode;
    details;
    constructor(statusCode, message, details) {
        // super is a keyword use to call the constructor of parent's class to access the parent's properties and methods
        super(message);
        this.statusCode = statusCode;
        this.details = details;
        this.name = " HttpError";
    }
}
//# sourceMappingURL=http-error.js.map