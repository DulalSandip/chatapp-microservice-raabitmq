import { RequestHandler } from "express";
import jwt from "jsonwebtoken";
import { HttpError, type AuthenticatedUser } from "@chatapp/common";
import { env } from "@/config/env";
import { JWTPayload } from "@/types/user-types-check/user.types.check";

export const requireAuth: RequestHandler = (req, _res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      throw new HttpError(401, "Unauthorized");
    }

    const [scheme, token] = authHeader.split(" ");

    if (scheme.toLowerCase() !== "bearer" || !token) {
      throw new HttpError(401, "Unauthorized");
    }

    const decoded = jwt.verify(token, env.JWT_SECRET) as JWTPayload;

    if (!decoded.sub) {
      throw new HttpError(401, "Unauthorized");
    }

    // Use AuthenticatedUser type
    const user: AuthenticatedUser = {
      id: decoded.sub,
      email: decoded.email,
    };

    req.user = user;

    next();
  } catch {
    next(new HttpError(401, "Unauthorized"));
  }
};
