import { getRedisClient } from "@/clients-connection/redis.client";
import { Conversation } from "@/types/conversation.types";

const CACHE_PREFIX = "conversation:";
const CACHE_TTL_SECONDS = 60;

// redis  when setting, it takes string, number , so converting objects into string
const serialize = (conversation: Conversation): string => {
  return JSON.stringify({
    ...conversation,
    createdAt: conversation.createdAt.toISOString(),
    updatedAt: conversation.updatedAt.toISOString(),
  });
};

// converting object into string again
const deserialize = (raw: string): Conversation => {
  const parsed = JSON.parse(raw) as Conversation & {
    createdAt: string;
    updatedAt: string;
  };
  return {
    ...parsed,
    createdAt: new Date(parsed.createdAt),
    updatedAt: new Date(parsed.updatedAt),
  };
};

export const conversationCache = {
  async get(conversationId: string): Promise<Conversation | null> {
    const redis = getRedisClient();
    const payload = await (await redis).get(`${CACHE_PREFIX}${conversationId}`);
    return payload ? deserialize(payload) : null;
  },

  async set(conversation: Conversation): Promise<void> {
    const redis = getRedisClient();
    (await redis).setex(
      `${CACHE_PREFIX}${conversation.id}`,
      CACHE_TTL_SECONDS,
      serialize(conversation),
    );
  },

  async delete(conversationId: string): Promise<void> {
    const redis = getRedisClient();
    (await redis).del(`${CACHE_PREFIX}${conversationId}`);
  },
};
