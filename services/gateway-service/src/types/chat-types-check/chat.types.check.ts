export interface ConversationDTO {
  id: string;
  title: string | null;
  participantIds: string[];
  createdAt: string;
  updatedAt: string;
  lastMessageAt: string | null;
  lastMessagePreview: string | null;
}

export interface CreateConversationPayload {
  title?: string | null;
  participantIds: string[];
}

export interface ConversationResponse {
  data: ConversationDTO;
}

export interface ConversationListResponse {
  data: ConversationDTO[];
}
/////////////////////////////////////////////////
export interface ReactionDto {
  emoji: string;
  userId: string;
  createdAt: string;
}

export interface MessageDto {
  id: string;
  conversationId: string;
  senderId: string;
  body: string;
  createdAt: string;
  reactions: ReactionDto[];
}

export interface MessageResponse {
  data: MessageDto;
}

export interface MessageListResponse {
  data: MessageDto[];
}

export interface CreateMessagePayload {
  body: string;
}
