import { getMongoClient } from "@/clients-connection/mongo.client";
import {
  Conversation,
  ConversationFilter,
  CreateConversationInput,
} from "@/types/conversation.types";
import { ObjectId } from "mongodb";
import { randomUUID } from "node:crypto";

const CONVERSATIONS_COLLECTION = "conversations";
const MESSAGES_COLLECTION = "messages";

const getConversationCollection = async () => {
  const client = await getMongoClient();
  return client.db().collection(CONVERSATIONS_COLLECTION);
};

const getMessageCollection = async () => {
  const client = await getMongoClient();
  return client.db().collection(MESSAGES_COLLECTION);
};

export const conversationRepository = {
  async create(input: CreateConversationInput): Promise<Conversation> {
    const conversation: Conversation = {
      id: randomUUID(),
      title: input.title ?? null,
      participantIds: input.participantIds,
      createdAt: new Date(),
      updatedAt: new Date(),
      lastMessageAt: null,
      lastMessagePreview: null,
    };
    const collection = await getConversationCollection();
    await collection.insertOne({
      _id: new ObjectId(conversation.id),
      ...conversation,
    });

    return conversation;
  },

  async findById(id: string): Promise<Conversation | null> {
    const collection = await getConversationCollection();
    const doc = await collection.findOne({ _id: new ObjectId(id) });
    if (!doc) return null;

    return {
      id: doc._id.toString(),
      title: doc.title ?? null,
      participantIds: doc.participantIds ?? [],
      createdAt: new Date(doc.createdAt),
      updatedAt: new Date(doc.updatedAt),
      lastMessageAt: doc.lastMessageAt ? new Date(doc.lastMessageAt) : null,
      lastMessagePreview: doc.lastMessagePreview ?? null,
    };
  },

  async findSummaries(filter: ConversationFilter): Promise<Conversation[]> {
    const collection = await getConversationCollection();
    const docs = await collection
      .find({
        participantIds: filter.participantId,
      })
      .sort({ lastMessageAt: -1, updatedAt: -1 })
      .toArray();

    return docs.map((doc) => ({
      id: doc._id.toString(),
      title: doc.title ?? null,
      participantIds: doc.participantIds ?? [],
      createdAt: new Date(doc.createdAt),
      updatedAt: new Date(doc.updatedAt),
      lastMessageAt: doc.lastMessageAt ? new Date(doc.lastMessageAt) : null,
      lastMessagePreview: doc.lastMessagePreview ?? null,
    }));
  },

  async updateConversation(
    conversationId: string,
    preview: string,
  ): Promise<void> {
    const collection = await getConversationCollection();
    await collection.updateOne(
      {
        _id: new ObjectId(conversationId),
      },
      {
        $set: {
          lastMessageAt: new Date(),
          lastMessagePreview: preview,
          updatedAt: new Date(),
        },
      },
    );
  },

  async deleteAll(): Promise<void> {
    const convCollection = await getConversationCollection();
    const msgCollection = await getMessageCollection();

    await Promise.all([convCollection.deleteMany({})]);
    await Promise.all([msgCollection.deleteMany({})]);
  },
};
