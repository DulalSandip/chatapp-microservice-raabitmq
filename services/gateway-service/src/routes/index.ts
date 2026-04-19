import { Router } from "express";
import authRouter from "./auth.routes";
import { userRouter } from "./user.routes";
import { chatConversationRouter } from "./chat.routes";

export const gatewayRoutes = (app: Router) => {
  // Health check endpoint for Docker/K8s
  app.get("/health", (_req, res) => {
    res.status(200).json({ status: "ok", service: "auth-service" });
  });
  app.use("/auth", authRouter);
  app.use("/users", userRouter);
  app.use("/conversations", chatConversationRouter);
};
