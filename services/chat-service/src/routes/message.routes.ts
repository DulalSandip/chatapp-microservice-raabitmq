import { createMessageHandler, listMessageHandler } from "@/controllers/message.controllers";
import { attachAuthenticatedUser } from "@/middleware/authenticated-user";
import { conversationIdParamsSchema } from "@/validation/converstion.validation.schema";
import { createMessageBodySchema, listMessagesQuerySchema } from "@/validation/message.validation.schema";
import { validateRequest } from "@chatapp/common";
import { Router } from "express";

export const messageRouter: Router = Router();

messageRouter.use(attachAuthenticatedUser);

messageRouter.post(
  "/:id/messages",
  validateRequest({
    params: conversationIdParamsSchema,
    body: createMessageBodySchema,
  }),
  createMessageHandler,
);


messageRouter.get(
  "/:id/messages",
  validateRequest({
    params: conversationIdParamsSchema,
    query: listMessagesQuerySchema,
  }),
  listMessageHandler,
);