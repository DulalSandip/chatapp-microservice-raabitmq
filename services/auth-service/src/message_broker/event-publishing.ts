import { env } from "@/config/env";
import { logger } from "@/utils/logger";
import {
  AUTH_EVENT_EXCHANGE,
  AUTH_USER_REGISTERED_ROUTING_KEY,
  AuthUserRegisteredEvent,
  AuthUserRegisteredPayload,
} from "@chatapp/common";
import { Channel, ChannelModel, connect } from "amqplib";

let channel: Channel | null = null;
let connectionRef: ChannelModel | null = null;

export const initPublisher = async () => {
  if (!env.RABBITMQ_URL) {
    logger.warn(
      "RABBITMQ_URL is not defined. Skipping RabbitMQ initialization",
    );
  }

  if (channel) return;

  const connection = await connect(env.RABBITMQ_URL);
  connectionRef = connection;

  channel = await connection.createChannel();
  await channel.assertExchange(AUTH_EVENT_EXCHANGE, "topic", { durable: true });

  connection.on("close", () => {
    logger.warn("RabbitMQ connection closed");
    channel = null;
    connectionRef = null;
  });

  logger.info("Auth Service RabbitMQ publisher initialized!");
};

export const publishUserRegistered = (payload: AuthUserRegisteredPayload) => {
  if (!channel) {
    logger.warn("RabbitMQ channel is not initialized. Cannot publish message.");
    return;
  }

  const event: AuthUserRegisteredEvent = {
    type: AUTH_USER_REGISTERED_ROUTING_KEY,
    payload,
    occurredAt: new Date().toISOString(),
    metadata: {
      version: 1,
    },
  };

  const published = channel.publish(
    AUTH_EVENT_EXCHANGE,
    AUTH_USER_REGISTERED_ROUTING_KEY,
    Buffer.from(JSON.stringify(event)),
    {
      contentType: "application/json",
      persistent: true,
    },
  );

  if (!published) {
    logger.warn({ event }, "Failed to publish user registered event");
  }
};

export const closePublisher = async () => {
  try {
    const ch = channel;
    if (ch) {
      await ch.close();
      channel = null;
    }
    const conn = connectionRef;
    if (conn) {
      await conn.close();
      connectionRef = null;
    }
  } catch (error) {
    logger.error({ err: error }, "Error closing RabbitMQ connection/channel");
  }
};
