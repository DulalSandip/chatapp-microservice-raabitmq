import { chatProxyService } from "@/services/chat-proxy.service";
import { getAuthenticatedUser } from "@/utils/auth";
import {
  createConversationBodySchema,
  getConversationIdParamsSchema,
  listConversationsQuerySchema,
} from "@/validation/chat-conversation.schema.validation";
import {
  createMessageBodySchema,
  listMessagesQuerySchema,
} from "@/validation/chat-message.schema.validation";
import { asyncHandler, HttpError } from "@chatapp/common";
import { RequestHandler } from "express";

export const createConversationHandler: RequestHandler = asyncHandler(
  async (req, res) => {
    const user = getAuthenticatedUser(req);
    const payload = createConversationBodySchema.parse(req.body);

    // checking and removing duplicate id from array
    const uniqueParticipantIds = Array.from(
      new Set([...payload.participantIds, user.id]),
    );

    if (uniqueParticipantIds.length < 2) {
      throw new HttpError(
        400,
        "Conversations must include atleast one other participant",
      );
    }

    const conversation = await chatProxyService.createConversation(user.id, {
      title: payload.title,
      participantIds: payload.participantIds,
    });

    res.status(201).json({ data: conversation });
  },
);

export const getConversationByIdHandler: RequestHandler = asyncHandler(
  async (req, res) => {
    const user = getAuthenticatedUser(req);
    const { id } = getConversationIdParamsSchema.parse(req.params);

    const conversation = await chatProxyService.getConversationById(
      id,
      user.id,
    );

    if (!conversation.participantIds.includes(user.id)) {
      throw new HttpError(
        403,
        "You are not a participant in this conversation",
      );
    }
    res.json({ data: conversation });
  },
);

export const listConversationsHandler: RequestHandler = asyncHandler(
  async (req, res) => {
    const user = getAuthenticatedUser(req);
    const { participantId } = listConversationsQuerySchema.parse(req.query);

    if (participantId && participantId !== user.id) {
      throw new HttpError(403, "Cannot list conversations for another user");
    }

    const conversations = await chatProxyService.listConversations(user.id);
    res.json({ data: conversations });
  },
);

export const createMessageHandler: RequestHandler = asyncHandler(
  async (req, res) => {
    const user = getAuthenticatedUser(req);
    const { id } = getConversationIdParamsSchema.parse(req.params);
    const payload = createMessageBodySchema.parse(req.body);
    const message = await chatProxyService.createMessage(id, user.id, {
      body: payload.body,
    });
    res.status(201).json({ data: message });
  },
);

export const listMessagesHandler: RequestHandler = asyncHandler(
  async (req, res) => {
    const user = getAuthenticatedUser(req);
    const { id } = getConversationIdParamsSchema.parse(req.params);
    const query = listMessagesQuerySchema.parse(req.query);
    const messages = await chatProxyService.listMessages(id, user.id, query);
    res.json({ data: messages });
  },
);
