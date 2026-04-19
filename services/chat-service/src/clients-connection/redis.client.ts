import { env } from "@/config/env";
import { logger } from "@/utils/logger";
import Redis from "ioredis";

let redis: Redis | null = null;

export const getRedisClient = async (): Promise<Redis> => {
  // if redis is a null or donot have connection then create new one

  if (!redis) {
    redis = new Redis(env.REDIS_URL);

    redis.on("error", (error) => {
      logger.error({ err: error }, "Redis connection error...");
    });

    redis.on("connect", () => {
      logger.info("Redis connection established");
    });

    redis.on("reconnect", () => {
      logger.info("Redis reconnecting...");
    });

    redis.on("close", () => {
      logger.warn("Redis connection closed");
    });
  }

  return redis;
};

export const connectRedis = async () => {
  const client = getRedisClient();

  if (
    (await client).status === "ready" ||
    (await client).status === "connecting"
  ) {
    return;
  }
  (await client).connect();
};

export const closeRedis = async () => {
  if (!redis) {
    return;
  }
  await redis.quit();
  logger.info("Redis connection quit");
  redis = null;
};
