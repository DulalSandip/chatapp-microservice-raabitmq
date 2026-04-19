import { asyncHandler, HttpError, USER_ID_HEADER, z } from "@chatapp/common";
import { RequestHandler } from "express";

const userIdSchema = z.string().uuid();
export const attachAuthenticatedUser: RequestHandler = (req, _res, next) => {
  try {
    const headerValue = req.header(USER_ID_HEADER);
    const userId = userIdSchema.parse(headerValue);

    req.user = { id: userId };
    next();
  } catch (error) {
    next(new HttpError(401, "Invalid or missing user context"));
  }
};
