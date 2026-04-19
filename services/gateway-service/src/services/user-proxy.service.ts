import { env } from "@/config/env";
import {
  CreateUserPayload,
  SearchUserParams,
  UserListResponse,
  UserResponse,
} from "@/types/user-types-check/user.types.check";
import { HttpError } from "@chatapp/common";
import axios from "axios";

const client = axios.create({
  baseURL: env.USER_SERVICE_URL,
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
  return status >= 500 ? "User Service is Unavailable" : "Something went wrong";
};

const handleAxiosError = (error: unknown): never => {
  if (!axios.isAxiosError(error) || !error.response) {
    throw new HttpError(500, "User service is unavailable");
  }
  const { status, data } = error.response as { status: number; data: unknown };
  throw new HttpError(status, resolvedMessage(status, data));
};

export const userProxyService = {
  async createuser(payload: CreateUserPayload): Promise<UserResponse> {
    try {
      const response = await client.post(`/users`, payload, authHeader);
      return response.data;
    } catch (error) {
      return handleAxiosError(error);
    }
  },

  async getAllUsers(): Promise<UserListResponse> {
    try {
      const response = await client.get(`/users`, authHeader);
      return response.data;
    } catch (error) {
      return handleAxiosError(error);
    }
  },

  async getUserById(id: string): Promise<UserResponse> {
    try {
      const response = await client.get(`/users/${id}`, authHeader);
      return response.data;
    } catch (error) {
      return handleAxiosError(error);
    }
  },

  async searchUsers(params: SearchUserParams): Promise<UserListResponse> {
    try {
      const response = await client.get(`/users/search`, {
        headers: authHeader.headers,
        params: {
          query: params.query,
          ...(params.limit ? { limit: params.limit } : {}),
          ...(params.exclude && params.exclude.length > 0
            ? { exclude: params.exclude }
            : {}),
        },
      });

      return response.data;
    } catch (error) {
      return handleAxiosError(error);
    }
  },
};
