import { messageService } from "@/services/message.services";
import { getAuthenticatedUser } from "@/utils/auth";
import { conversationIdParamsSchema } from "@/validation/converstion.validation.schema";
import {
  createMessageBodySchema,
  listMessagesQuerySchema,
} from "@/validation/message.validation.schema";
import { asyncHandler } from "@chatapp/common";
import { RequestHandler } from "express";

export const createMessageHandler: RequestHandler = asyncHandler(
  async (req, res) => {
    const user = getAuthenticatedUser(req);

    const payload = createMessageBodySchema.parse(req.body);
    const { id: conversationId } = conversationIdParamsSchema.parse(req.params);

    const message = await messageService.createMessage(
      conversationId,
      user.id,
      payload.body,
    );

    res.status(201).json({ data: message });
  },
);

export const listMessageHandler: RequestHandler = asyncHandler(
  async (req, res) => {
    const user = getAuthenticatedUser(req);

    const { id: conversationId } = conversationIdParamsSchema.parse(req.params);
    const query = listMessagesQuerySchema.parse(req.query);

    const messages = await messageService.listMessages(
      conversationId,
      user.id,
      {
        limit: query.limit,
        after: query.after ? new Date(query.after) : undefined,
      },
    );
    res.status(200).json({ data: messages });
  },
);
