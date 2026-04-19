import { getMongoClient } from "@/clients-connection/mongo.client";
import { Message, MessageListOptions } from "@/types/message.types";
import { HttpError } from "@chatapp/common";
import { randomUUID } from "node:crypto";

const MESSAGES_COLLECTION = "messages";

const getMessageCollection = async () => {
  const client = await getMongoClient();
  return client.db().collection<Message>(MESSAGES_COLLECTION);
};
export const messageRepository = {
  async create(
    conversationId: string,
    senderId: string,
    body: string,
  ): Promise<Message> {
    const collection = await getMessageCollection();

    const document: Message = {
      id: randomUUID(),
      conversationId,
      senderId,
      body,
      createdAt: new Date(),
      reactions: [],
    };
    await collection.insertOne(document);

    return document;
  },

  async findById(messageId: string): Promise<Message> {
    const collection = await getMessageCollection();
    const doc = await collection.findOne({ id: messageId });

    if (!doc) {
      //   throw new Error(`Message ${messageId} not found`);
      throw new HttpError(404, `Message ${messageId} not found`);
    }

    return {
      id: doc.id,
      conversationId: doc.conversationId,
      senderId: doc.senderId,
      body: doc.body,
      createdAt: doc.createdAt,
      reactions: doc.reactions,
    };
  },

  async findByConversation(
    conversationId: string,
    options: MessageListOptions = {},
  ): Promise<Message[]> {
    const query: any = { conversationId };

	  // load the message greate than allocated date and time like load message of 2025-1-8 greater than 10:15 am
    if (options.after) {
      query.createdAt = { $gt: options.after };
    }
    const collection = await getMessageCollection();
    const docs = await collection
      .find(query)
      .sort({ createdAt: -1 })
      .limit(options.limit ?? 50)
      .toArray();

    return docs.map((doc) => ({
      id: doc.id,
      conversationId: doc.conversationId,
      senderId: doc.senderId,
      body: doc.body,
      createdAt: doc.createdAt,
      reactions: doc.reactions,
    }));
  },
};
