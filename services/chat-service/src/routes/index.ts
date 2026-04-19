import { Router } from "express";
import { conversationChatRouter } from "./conversation.routes";
import { messageRouter } from "./message.routes";

export const conversationChatRoutes = (app: Router) => {
  // Health check endpoint for Docker/K8s
  app.get("/health", (_req, res) => {
    res.status(200).json({ status: "ok", service: "auth-service" });
  });
  app.use("/conversations", conversationChatRouter, messageRouter);
};
