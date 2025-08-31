import { z } from 'zod';

export const userResponseSchema = z.object({
  data: z.object({
    id: z.number(),
    email: z.string().email(),
    first_name: z.string(),
    last_name: z.string(),
    avatar: z.string().url(),
  }),
  support: z.object({
    url: z.string().url(),
    text: z.string(),
  }),
});

export type UserResponse = z.infer<typeof userResponseSchema>;
