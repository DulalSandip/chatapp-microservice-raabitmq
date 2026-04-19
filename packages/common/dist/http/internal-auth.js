import { HttpError } from "../errors/http-error";
const DEFAULT_HEADER_NAME = "x-internal-token";
export const createInternalAuthMiddleware = (expectedToken, options = {}) => {
    const headerName = options.headerName?.toLowerCase() ?? DEFAULT_HEADER_NAME;
    // Create a set of exempt paths for efficient lookup
    const exemptPaths = new Set(options.exemptPaths ?? []);
    return (req, _res, next) => {
        // Allow requests to exempt paths without authentication like /health doesn't need authentication
        if (exemptPaths.has(req.path)) {
            next();
            return;
        }
        // Check for the expected token in the specified header
        const provided = req.headers[headerName];
        // Handle cases where the header is missing or has multiple values
        const token = Array.isArray(provided) ? provided[0] : provided;
        // If the token is missing or does not match the expected token, return a 401 Unauthorized error
        if (typeof token !== "string" || token !== expectedToken) {
            next(new HttpError(401, "Unauthorized"));
            return;
        }
        next();
    };
};
//# sourceMappingURL=internal-auth.js.map