import { z } from 'zod';

export const SignupSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  password: z.string().min(6)
});

export type SignupDTO = z.infer<typeof SignupSchema>;