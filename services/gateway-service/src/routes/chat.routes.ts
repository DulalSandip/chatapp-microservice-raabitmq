import {
  createConversationHandler,
  createMessageHandler,
  getConversationByIdHandler,
  listConversationsHandler,
  listMessagesHandler,
} from "@/controllers/chat.controller";
import { requireAuth } from "@/middleware/require-auth";
import {
  createConversationBodySchema,
  getConversationIdParamsSchema,
  listConversationsQuerySchema,
} from "@/validation/chat-conversation.schema.validation";
import {
  createMessageBodySchema,
  listMessagesQuerySchema,
} from "@/validation/chat-message.schema.validation";
import { validateRequest } from "@chatapp/common";
import { Router } from "express";

export const chatConversationRouter: Router = Router();

chatConversationRouter.use(requireAuth);
chatConversationRouter.post(
  "/",
  validateRequest({ body: createConversationBodySchema }),
  createConversationHandler,
);

chatConversationRouter.get(
  "/:id",
  validateRequest({ body: getConversationIdParamsSchema }),
  getConversationByIdHandler,
);

chatConversationRouter.get(
  "/",
  validateRequest({ query: listConversationsQuerySchema }),
  listConversationsHandler,
);

chatConversationRouter.post(
  "/:id/messages",
  validateRequest({
    params: getConversationIdParamsSchema,
    body: createMessageBodySchema,
  }),
  createMessageHandler,
);

chatConversationRouter.get(
  "/:id/messages",
  validateRequest({
    params: getConversationIdParamsSchema,
    query: listMessagesQuerySchema,
  }),
  listMessagesHandler,
);
