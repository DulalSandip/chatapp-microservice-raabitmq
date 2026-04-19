import {
  USER_CREATED_ROUTING_KEY,
  USER_EVENTS_EXCHANGE,
  UserCreatedEvent,
} from "@chatapp/common";

import {
  connect,
  type ConsumeMessage,
  type Channel,
  type ChannelModel,
} from "amqplib";

import { env } from "@/config/env";
import { logger } from "@/utils/logger";
import { userRepository } from "@/repositories/user.repositories";

let connectionRef: ChannelModel | null = null;
let channel: Channel | null = null;
let consumerTag: string | null = null;

const QUEUE_NAME = "user-service.user-events";

export const startAuthEventConsumer = async () => {
  if (!env.RABBITMQ_URL) {
    logger.warn("RabbitMQ URL is not configured, skip");
    return;
  }

  if (channel) return;

  const connection = await connect(env.RABBITMQ_URL);
  connectionRef = connection;

  const ch = await connection.createChannel();
  channel = ch;

  await ch.assertExchange(USER_EVENTS_EXCHANGE, "topic", { durable: true });

  const queue = await ch.assertQueue(QUEUE_NAME, { durable: true });

  await ch.bindQueue(
    queue.queue,
    USER_EVENTS_EXCHANGE,
    USER_CREATED_ROUTING_KEY,
  );

  const result = await ch.consume(
    queue.queue,
    async (msg: ConsumeMessage | null) => {
      if (!msg) return;

      try {
        const raw = msg.content.toString("utf-8");
        const event = JSON.parse(raw) as UserCreatedEvent;

        await userRepository.upsertUser(event.payload);

        ch.ack(msg);
      } catch (error) {
        logger.error({ err: error }, "Failed to process auth event");
        ch.nack(msg, false, false);
      }
    },
  );

  consumerTag = result.consumerTag;

  connection.on("close", () => {
    logger.warn("Auth consumer connection closed");
    connectionRef = null;
    channel = null;
    consumerTag = null;
  });

  connection.on("error", (error: any) => {
    logger.error({ err: error }, "Auth consumer connection error");
  });

  logger.info("Auth event consumer started");
};

export const stopAuthEventConsume = async () => {
  try {
    if (channel && consumerTag) {
      await channel.cancel(consumerTag);
      consumerTag = null;
    }

    if (channel) {
      await channel.close();
      channel = null;
    }

    if (connectionRef) {
      await connectionRef.close();
      connectionRef = null;
    }

    logger.info("Auth event consumer stopped");
  } catch (error) {
    logger.error({ err: error }, "Failed to stop auth event consumer");
  }
};
