import { AuthenticatedUser, HttpError } from "@chatapp/common";
import { Request } from "express";

export const getAuthenticatedUser = (req: Request): AuthenticatedUser => {
  if (!req.user) {
    throw new HttpError(401, "Unauthorized");
  }
  return req.user;
};
