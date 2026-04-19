import { env } from "@/config/env";
import { logger } from "@/utils/logger";
import {
  USER_CREATED_ROUTING_KEY,
  USER_EVENTS_EXCHANGE,
  UserCreatedEvent,
  UserCreatedPayload,
} from "@chatapp/common";

import { connect, type Channel, type ChannelModel } from "amqplib";

let connectionRef: ChannelModel | null = null;
let channel: Channel | null = null;

export const initPublisher = async () => {
  if (!env.RABBITMQ_URL) {
    logger.warn(
      "RABBITMQ_URL is not defined. Skiping RabbitMQ initialization.",
    );
    return;
  }
  // if channel is not null which means have active connection, then it return existing connection
  if (channel) {
    return;
  }

  // if channel is null or don't have active connection, then initialize new one
  const connection = await connect(env.RABBITMQ_URL);
  connectionRef = connection;
  channel = await connection.createChannel();
  await channel.assertExchange(USER_EVENTS_EXCHANGE, "topic", {
    durable: true,
  });

  connection.on("error", (err) => {
    logger.error({ err }, "RabbitMQ connection error...");
  });
  connection.on("close", () => {
    (logger.warn("RabbitMQ connection closed"),
      ((channel = null), (connectionRef = null)));
  });

  logger.info("User Service RabbitMQ publisher initialized");
};

export const publishUserCreatedEvent = async (payload: UserCreatedPayload) => {
  if (!channel) {
    logger.warn("RabbitMQ channel is not initialized. Cannot publish message.");
    return;
  }

  const event: UserCreatedEvent = {
    type: USER_CREATED_ROUTING_KEY,
    payload,
    occurredAt: new Date().toISOString(),
    metadata: {
      version: 1,
    },
  };

  const published = channel.publish(
    USER_EVENTS_EXCHANGE,
    USER_CREATED_ROUTING_KEY,
    Buffer.from(JSON.stringify(event)),
    {
      contentType: "application/json",
      persistent: true,
    },
  );

  if (!published) {
    logger.warn({ event }, "Failed to publish user created event");
  }
};

export const closePublisher = async () => {
  try {
    if (channel) {
      await channel.close();
      channel = null;
    }

    if (connectionRef) {
      await connectionRef.close();
      connectionRef = null;
    }
  } catch (error) {
    logger.error({ err: error }, "Error closing RabbitMQ connection/channel");
  }
};
