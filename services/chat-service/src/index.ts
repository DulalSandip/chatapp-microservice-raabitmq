import { createServer } from "node:http";
import { createApp } from "./app";
import { env } from "@/config/env";
import { logger } from "./utils/logger";
import { closeRedis, connectRedis } from "./clients-connection/redis.client";
import {
  closeMongoClient,
  getMongoClient,
} from "./clients-connection/mongo.client";

export const main = async () => {
  try {
    // Mongodb and redis connecting
    getMongoClient();
    connectRedis();

    const app = createApp();
    const server = createServer(app);

    const port = env.CHAT_SERVICE_PORT;

    server.listen(port, () => {
      logger.info({ port }, "Chat Service is running");
    });

    const shutdown = () => {
      logger.info("Shutting down chat service...");

      Promise.all([closeMongoClient(), closeRedis()])
        .catch((error: unknown) => {
          logger.info({ error }, "Error during shutdown chat service...");
        })
        .finally(() => {
          server.close(() => process.exit(0));
        });
    };

    process.on("SIGINT", shutdown);
    process.on("SIGTERM", shutdown);
  } catch (error) {
    logger.error({ error }, "Failed to start chat service");
    process.exit(1);
  }
};

void main();
