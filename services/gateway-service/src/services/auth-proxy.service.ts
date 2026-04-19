import axios from "axios";

import { env } from "@/config/env";
import { HttpError } from "@chatapp/common";
import {
  AuthResponse,
  Registerpayload,
} from "@/types/auth-types-check/auth.types.check";

const client = axios.create({
  baseURL: env.AUTH_SERVICE_URL,
  timeout: 5000,
});

const authHeader = {
  headers: {
    "x-internal-token": env.INTERNAL_API_TOKEN,
  },
};

const resolvedMessage = (status: number, data: any): string => {
  const message = data?.message;

  if (typeof message === "string" && message.trim()) {
    return message;
  }
  return status >= 500
    ? "Authentication Service is Unavailable"
    : "Something went wrong";
};

const handleAxiosError = (error: unknown): never => {
  if (!axios.isAxiosError(error) || !error.response) {
    throw new HttpError(500, "Authentication service is unavailable");
  }
  const { status, data } = error.response as { status: number; data: unknown };
  throw new HttpError(status, resolvedMessage(status, data));
};

export const authProxyService = {
  async register(payload: Registerpayload): Promise<AuthResponse> {
    try {
      const response = await client.post("/auth/register", payload, authHeader);

      return response.data;
    } catch (error) {
      return handleAxiosError(error);
    }
  },
};
