import {
  createUser,
  getAllUser,
  getUserById,
  searchUsers,
} from "@/controllers/user.controller";
import { requireAuth } from "@/middleware/require-auth";
import {
  createUserSchema,
  searchUsersQuerySchema,
  userIdParamsSchema,
} from "@/validation/user.schema.validation";
import { asyncHandler, validateRequest } from "@chatapp/common";
import { Router } from "express";

export const userRouter: Router = Router();

userRouter.get("/", asyncHandler(getAllUser));
userRouter.get(
  "/search",
  requireAuth,

  validateRequest({ query: searchUsersQuerySchema }),
  asyncHandler(searchUsers),
);
userRouter.get(
  "/:id",
  requireAuth,

  validateRequest({ params: userIdParamsSchema }),
  asyncHandler(getUserById),
);
userRouter.post(
  "/",
  validateRequest({ body: createUserSchema }),
  asyncHandler(createUser),
);
