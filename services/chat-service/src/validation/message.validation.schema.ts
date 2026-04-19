import { z } from "@chatapp/common";

export const createMessageBodySchema = z.object({
  body: z.string().min(1).max(2000),
});

export const createMessageSchema = createMessageBodySchema.extend({
  conversationId: z.string().uuid(),
});

export const listMessagesQuerySchema = z.object({
  // coerce converts input values to a number type before applying validation rules like "25" to 25.
  limit: z.coerce.number().int().min(1).max(200).optional(),
  after: z.string().datetime().optional(),
});
