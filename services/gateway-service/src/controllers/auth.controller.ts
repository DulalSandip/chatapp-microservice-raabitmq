import { authProxyService } from "@/services/auth-proxy.service";
import { Registerpayload } from "@/types/auth-types-check/auth.types.check";
import { registerSchema } from "@/validation/auth.schema.validation";
import { asyncHandler } from "@chatapp/common";
import { RequestHandler } from "express";

export const registerUser: RequestHandler = asyncHandler(
  async (req, res, next) => {
    const payload = registerSchema.parse(req.body);
    const response = await authProxyService.register(payload);

    res.status(201).json(response);
  },
);
