import "dotenv/config";
import { createEnv, z } from "@chatapp/common";

//z.object() is used to define the shape of the environment variables that we expect to have in our application. We can add the required environment variables and their types here. For example, if we expect to have a PORT variable that should be a number, we can define it like this:
const envSchema = z.object({
  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),
  GATEWAY_SERVICE_PORT: z.coerce
    .number()
    .int()
    .min(0)
    .max(65_535)
    .default(4000),
  AUTH_SERVICE_URL: z.string().url(),
  USER_SERVICE_URL: z.string().url(),
  CHAT_SERVICE_URL: z.string().url(),
  INTERNAL_API_TOKEN: z.string().min(16),
  JWT_SECRET: z.string().min(8),
});

type EnvType = z.infer<typeof envSchema>;

export const env: EnvType = createEnv(envSchema, {
  serviceName: "gateway-service",
}) as EnvType;

export type Env = typeof env;
