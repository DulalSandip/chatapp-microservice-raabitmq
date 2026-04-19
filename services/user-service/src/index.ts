import { createServer } from "node:http";
import { createApp } from "./app";
import { env } from "@/config/env";
import { logger } from "./utils/logger";
import { connectToDatabase, initModels } from "./models";
import { startAuthEventConsumer } from "./message_broker/auth-consumer";
import { initPublisher } from "./message_broker/event-publisher";

export const main = async () => {
  try {
    connectToDatabase();
    initModels();

    startAuthEventConsumer();
    initPublisher();
    const app = createApp();
    const server = createServer(app);

    const port = env.USER_SERVICE_PORT;

    server.listen(port, () => {
      logger.info({ port }, "User Service is running");
    });

    const shutdown = () => {
      logger.info("Shutting down user service...");

      Promise.all([])
        .catch((error: unknown) => {
          logger.info({ error }, "Error during shutdown user service...");
        })
        .finally(() => {
          server.close(() => process.exit(0));
        });
    };

    process.on("SIGINT", shutdown);
    process.on("SIGTERM", shutdown);
  } catch (error) {
    logger.error({ error }, "Failed to start user service");
    process.exit(1);
  }
};

void main();
