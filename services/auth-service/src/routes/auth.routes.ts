import {
  loginHandler,
  refreshHandler,
  registerHandler,
  revokeHandler,
} from "@/controllers/auth.controller";
import { validateRequest } from "@chatapp/common";
import { Router } from "express";
import {
  loginSchema,
  refreshSchema,
  registerSchema,
  revokeSchema,
} from "./auth.schema.validation";

const authRouter: Router = Router();

authRouter.post(
  "/register",
  validateRequest({ body: registerSchema.shape.body }),
  registerHandler,
);
authRouter.post(
  "/login",
  validateRequest({ body: loginSchema.shape.body }),
  loginHandler,
);
authRouter.post(
  "/refresh",
  validateRequest({ body: refreshSchema.shape.body }),
  refreshHandler,
);
authRouter.post(
  "/revoke",
  validateRequest({ body: revokeSchema.shape.body }),
  revokeHandler,
);

export default authRouter;
