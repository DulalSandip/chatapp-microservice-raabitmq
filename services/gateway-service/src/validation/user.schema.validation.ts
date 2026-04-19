import { z } from "@chatapp/common";

export const createUserSchema = z.object({
  email: z.string().email(),
  displayName: z.string().min(3).max(255),
});

export const userIdParamsSchema = z.object({
  id: z.string().uuid(),
});

export const searchUsersQuerySchema = z.object({
  query: z.string().min(3).max(255),
  limit: z.number().min(1).max(25).optional(),
  exclude: z.array(z.string().uuid()).optional(),
});

// export type CreateUserBody = z.infer<typeof createUserSchema>;
// export type UserIdParams = z.infer<typeof userIdParamsSchema>;
export type SearchUsersQuery = z.infer<typeof searchUsersQuerySchema>;
