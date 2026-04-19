import {
  createConversationHandler,
  getConversationhandlerById,
  listConversationHandler,
} from "@/controllers/conversation.controllers";
import { attachAuthenticatedUser } from "@/middleware/authenticated-user";
import {
  conversationIdParamsSchema,
  createConversationSchema,
  listConversationsQuerySchema,
} from "@/validation/converstion.validation.schema";
import { validateRequest } from "@chatapp/common";
import { Router } from "express";

export const conversationChatRouter: Router = Router();

// Attach authenicated user to request
conversationChatRouter.use(attachAuthenticatedUser);

conversationChatRouter.post(
  "/",
  validateRequest({ body: createConversationSchema }),
  createConversationHandler,
);

(conversationChatRouter.get(
  "/id",
  validateRequest({ params: conversationIdParamsSchema }),
),
  getConversationhandlerById);

conversationChatRouter.get(
  "/",
  validateRequest({ query: listConversationsQuerySchema }),
  listConversationHandler,
);
