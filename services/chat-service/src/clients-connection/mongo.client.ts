import { env } from "@/config/env";
import { logger } from "@/utils/logger";
import { MongoClient } from "mongodb";

// client variable can be a mongoclient object or null, but before the client is initialized, it will be null.
let client: MongoClient | null = null;

export const getMongoClient = async (): Promise<MongoClient> => {
  // if client is already initialized or connected, then return existing client
  if (client) {
    return client;
  }

  // else if client is a null or doonot have connection, then create new one
  const mongoUrl = env.CHAT_MONGO_DB_URL;
  client = new MongoClient(mongoUrl);
  await client.connect();
  logger.info("MongoDB connection established");
  return client;
};

export const closeMongoClient = async () => {
  // if no active connection is found, exit it.
  if (!client) return;

  await client.close();
  logger.info("MongoDB connection closed");
  client = null;
};
