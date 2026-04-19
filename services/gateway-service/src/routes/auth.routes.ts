import { registerUser } from "@/controllers/auth.controller";
import { registerSchema } from "@/validation/auth.schema.validation";
import { asyncHandler, validateRequest } from "@chatapp/common";
import { Router } from "express";

const authRouter: Router = Router();

authRouter.post(
  "/register",
  validateRequest({ body: registerSchema }),
  asyncHandler(registerUser),
);

export default authRouter;
