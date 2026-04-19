import {
  register,
  login,
  refreshTokens,
  revokeRefreshToken,
} from "@/services/auth.service";
import { LoginInput, RegisterInput } from "@/types/auth.types";
import { asyncHandler, HttpError } from "@chatapp/common";
import { RequestHandler } from "express";
import { NextFunction, Request, Response } from "express";

export const registerHandler: RequestHandler = asyncHandler(
  async (req: Request, res: Response) => {
    const payload = req.body as RegisterInput;
    const user = await register(payload);

    res.status(201).json(user);
  },
);

export const loginHandler: RequestHandler = asyncHandler(
  async (req: Request, res: Response) => {
    const payload = req.body as LoginInput;
    const user = await login(payload);
    res.status(200).json(user);
  },
);

export const refreshHandler: RequestHandler = asyncHandler(
  async (req: Request, res: Response) => {
    const { refreshToken } = req.body as { refreshToken?: string };

    if (!refreshToken) {
      throw new HttpError(400, "Refresh token is required");
    }

    const tokens = await refreshTokens(refreshToken);
  },
);

export const revokeHandler: RequestHandler = asyncHandler(
  async (req: Request, res: Response) => {
    const { userId } = req.body as { userId?: string };
    if (!userId) {
      throw new HttpError(400, "userId is required");
    }

    await revokeRefreshToken(userId);
    res.status(204).send();
  },
);
