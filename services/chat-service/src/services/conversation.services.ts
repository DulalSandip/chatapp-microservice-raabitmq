import { conversationCache } from "@/cache/conversation.cache";
import { conversationRepository } from "@/repositories/conversation.repositories";
import {
  Conversation,
  ConversationFilter,
  ConversationSummary,
  CreateConversationInput,
} from "@/types/conversation.types";
import { HttpError } from "@chatapp/common";

export const conversationService = {
  async createConversation(
    input: CreateConversationInput,
  ): Promise<Conversation> {
    const conversation = await conversationRepository.create(input);
    await conversationCache.set(conversation);
    return conversation;
  },

  async getConversationById(id: string): Promise<Conversation> {
    //first find from cache
    const cached = await conversationCache.get(id);
    //if found from cache, then return from cache
    if (cached) {
      return cached;
    }
    // if not found from cache, then find from database i.e repository
    const conversation = await conversationRepository.findById(id);
    if (!conversation) {
      throw new HttpError(404, "Conversation not found");
    }
    await conversationCache.set(conversation);

    return conversation;
  },

  async listConversation(
    filter: ConversationFilter,
  ): Promise<ConversationSummary[]> {
    return conversationRepository.findSummaries(filter);
  },

  async updateConversation(
    conversationId: string,
    preview: string,
  ): Promise<void> {
    await conversationRepository.updateConversation(conversationId, preview);
    await conversationCache.delete(conversationId);
  },
};
