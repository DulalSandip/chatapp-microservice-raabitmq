import { z } from "zod";

interface EnvOptions {
  source?: NodeJS.ProcessEnv;
  serviceName?: string;
}

export const createEnv = (
  schema: z.ZodObject<any>,
  options: EnvOptions = {},
) => {
  const { source = process.env, serviceName = "service" } = options;

  const result = schema.safeParse(source);

  if (!result.success) {
    console.error(
      `[${serviceName}] Invalid environment variables`,
      result.error.format(),
    );
    process.exit(1); // stop app immediately
  }

  return result.data;
};
