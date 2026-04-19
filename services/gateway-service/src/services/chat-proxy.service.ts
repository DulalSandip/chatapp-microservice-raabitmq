import { env } from "@/config/env";
import {
  ConversationDTO,
  ConversationListResponse,
  CreateConversationPayload,
  CreateMessagePayload,
  MessageDto,
  MessageListResponse,
  MessageResponse,
} from "@/types/chat-types-check/chat.types.check";
import { HttpError, USER_ID_HEADER } from "@chatapp/common";
import axios from "axios";

const client = axios.create({
  baseURL: env.CHAT_SERVICE_URL,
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
    ? "Chat conversation Service is Unavailable"
    : "Something went wrong";
};

const handleAxiosError = (error: unknown): never => {
  if (!axios.isAxiosError(error) || !error.response) {
    throw new HttpError(500, "Chat conversation service is unavailable");
  }
  const { status, data } = error.response as { status: number; data: unknown };
  throw new HttpError(status, resolvedMessage(status, data));
};

export const chatProxyService = {
  async createConversation(
    userId: string,
    payload: CreateConversationPayload,
  ): Promise<ConversationDTO> {
    try {
      const response = await client.post("/conversations", payload, {
        headers: {
          ...authHeader.headers,
          [USER_ID_HEADER]: userId,
        },
      });
      return response.data.data;
    } catch (error) {
      return handleAxiosError(error);
    }
  },

  async getConversationById(
    id: string,
    userId: string,
  ): Promise<ConversationDTO> {
    try {
      const response = await client.get(`/conversations/${id}`, {
        headers: {
          ...authHeader.headers,
          [USER_ID_HEADER]: userId,
        },
      });

      return await response.data.data;
    } catch (error) {
      return handleAxiosError(error);
    }
  },

  async listConversations(userId: string): Promise<ConversationListResponse> {
    try {
      const response = await client.get("/conversations", {
        headers: {
          ...authHeader.headers,
          [USER_ID_HEADER]: userId,
        },
      });

      return response.data.data;
    } catch (error) {
      return handleAxiosError(error);
    }
  },

  async createMessage(
    conversationId: string,
    userId: string,
    payload: CreateMessagePayload,
  ): Promise<MessageDto> {
    try {
      const response = await client.post<MessageResponse>(
        `/conversations/${conversationId}/messages`,

        payload,
        {
          headers: {
            ...authHeader.headers,
            [USER_ID_HEADER]: userId,
          },
        },
      );

      return response.data.data;
    } catch (error) {
      return handleAxiosError(error);
    }
  },

  async listMessages(
    conversationId: string,
    userId: string,
    query: { limit?: number; after?: string },
  ): Promise<MessageDto[]> {
    try {
      const response = await client.get<MessageListResponse>(
        `/conversations/${conversationId}/messages`,
        {
          params: query,
          headers: {
            ...authHeader.headers,
            [USER_ID_HEADER]: userId,
          },
        },
      );
      return response.data.data;
    } catch (error) {
      return handleAxiosError(error);
    }
  },
};
