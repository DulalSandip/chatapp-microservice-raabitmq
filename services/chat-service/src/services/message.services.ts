import {
  CreateMessageInput,
  Message,
  MessageListOptions,
} from "@/types/message.types";
import { conversationService } from "./conversation.services";
import { HttpError } from "@chatapp/common";
import { messageRepository } from "@/repositories/message.repositories";

export const messageService = {
  async createMessage(
    conversationId: string,
    senderId: string,
    body: string,
  ): Promise<Message> {
    //Ensuring conversation exists before inserting message
    const conversation =
      await conversationService.getConversationById(conversationId);
    if (!conversation.participantIds.includes(senderId)) {
      throw new HttpError(403, "Sender is not part of this conversation");
    }
    const message = await messageRepository.create(
      conversationId,
      senderId,
      body,
    );
    // update conversation preview and last updated time
    await conversationService.updateConversation(
      conversationId,
      body.slice(0, 120),
    );
    return message;
  },

  async listMessages(
    conversationId: string,
    requesterId: string,
    options: MessageListOptions = {},
  ): Promise<Message[]> {
    //Ensuring conversation exists before inserting message

    const conversation =
      await conversationService.getConversationById(conversationId);

    if (!conversation.participantIds.includes(requesterId)) {
      throw new HttpError(403, "Requester is not part of this conversation");
    }

    return messageRepository.findByConversation(conversationId, options);
  },
};
