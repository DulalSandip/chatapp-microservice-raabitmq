import { userService } from "@/services/user.service";
import { createUserInput } from "@/types/user.types";
import {
  CreateUserBody,
  SearchUsersQuery,
  UserIdParams,
} from "@/validation/user.validation.schema";
import { asyncHandler } from "@chatapp/common";
import { Request, RequestHandler, Response } from "express";

export const createUser: RequestHandler = asyncHandler(
  async (req: Request, res: Response) => {
    const payload = req.body as CreateUserBody;
    const user = await userService.createuser(payload);

    res.status(201).json({
      status: true,
      message: "User created successfully",
      data: user,
    });
  },
);

export const getAllUsers: RequestHandler = asyncHandler(
  async (req: Request, res: Response) => {
    const users = await userService.getAllUsers();
    res.json({ data: users });
  },
);

export const getUserById: RequestHandler = asyncHandler(
  async (req: Request, res: Response) => {
    const { id } = req.params as UserIdParams;
    const user = await userService.getUserById(id);
    res.status(200).json({ data: user });
  },
);

export const searchUsers: RequestHandler = asyncHandler(
  async (req: Request, res: Response) => {
    const { query, limit, exclude } = req.params as unknown as SearchUsersQuery;

    const user = await userService.searchUsers({
      query,
      limit,
      excludeIds: exclude,
    });
    res.json({ data: user });
  },
);
