import { userProxyService } from "@/services/user-proxy.service";
import { getAuthenticatedUser } from "@/utils/auth";
import {
  createUserSchema,
  userIdParamsSchema,
  searchUsersQuerySchema,
  SearchUsersQuery,
} from "@/validation/user.schema.validation";
import { asyncHandler } from "@chatapp/common";
import { RequestHandler } from "express";

export const createUser: RequestHandler = asyncHandler(
  async (req, res, next) => {
    const payload = createUserSchema.parse(req.body);

    const response = await userProxyService.createuser(payload);
    res.status(201).json({ data: response });
  },
);

export const getUserById: RequestHandler = asyncHandler(
  async (req, res, next) => {
    const { id } = userIdParamsSchema.parse(req.params);

    const response = await userProxyService.getUserById(id);
    res.status(200).json({ data: response });
  },
);

export const getAllUser: RequestHandler = asyncHandler(
  async (req, res, next) => {
    const response = await userProxyService.getAllUsers();
    res.status(201).json({ data: response });
  },
);

export const searchUsers: RequestHandler = asyncHandler(
  async (req, res, next) => {
    const user = getAuthenticatedUser(req);
    const searchQuery: SearchUsersQuery = searchUsersQuerySchema.parse(
      req.query,
    );
    const { query, limit, exclude } = searchQuery;
    const sanitizedExclude = Array.from(new Set([...(exclude ?? []), user.id]));

    const users = await userProxyService.searchUsers({
      query,
      limit,
      exclude: sanitizedExclude,
    });

    return res.status(200).json({ data: users });
  },
);
