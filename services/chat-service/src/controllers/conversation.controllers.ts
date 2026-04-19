import { conversationService } from "@/services/conversation.services";
import { getAuthenticatedUser } from "@/utils/auth";
import {
  conversationIdParamsSchema,
  createConversationSchema,
  listConversationsQuerySchema,
} from "@/validation/converstion.validation.schema";
import { asyncHandler, HttpError } from "@chatapp/common";
import { RequestHandler } from "express";

export const createConversationHandler: RequestHandler = asyncHandler(
	async (req, res) => {
		// safely reads the authenticated user from the request
    const user = getAuthenticatedUser(req);

    const payload = createConversationSchema.parse(req.body);
    const uniqueParticipantIds = Array.from(
      new Set([...payload.participantIds, user.id]),
    );

    if (uniqueParticipantIds.length < 2) {
      throw new HttpError(
        400,
        "Conversation must include atleast one other participant",
      );
    }

    const conversation = await conversationService.createConversation({
      title: payload.title ?? "",
      participantIds: uniqueParticipantIds,
    });

    res.status(201).json({ data: conversation });
  },
);

export const getConversationhandlerById: RequestHandler = asyncHandler(
  async (req, res) => {
    const user = getAuthenticatedUser(req);
    const { id } = conversationIdParamsSchema.parse(req.params);

    const conversation = await conversationService.getConversationById(id);
    if (!conversation.participantIds.includes(user.id)) {
      throw new HttpError(403, "Unauthorized");
    }

    res.status(200).json({ data: conversation });
  },
);

export const listConversationHandler: RequestHandler = asyncHandler(
  async (req, res) => {
    const user = getAuthenticatedUser(req);
    const filter = listConversationsQuerySchema.parse(req.query);
    if (filter.participantId && filter.participantId !== user.id) {
      throw new HttpError(403, "Unauthorized");
    }

    const conversations = await conversationService.listConversation({
      participantId: user.id,
    });
    res.status(201).json({ data: conversations });
  },
);
