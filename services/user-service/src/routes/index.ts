import { Router } from "express";
import { userRouter } from "./user.routes";

export const userRoutes = (app: Router) => {
  // Health check endpoint for Docker/K8s
  app.get("/health", (_req, res) => {
    res.status(200).json({ status: "ok", service: "auth-service" });
  });
  app.use("/users", userRouter);
};
