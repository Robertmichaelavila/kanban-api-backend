import { z } from 'zod';

export const AuthResponseSchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  email: z.string().email(),
  role: z.enum(['AUTH', 'MEMBER'])
});

export type AuthResponseDTO = z.infer<typeof AuthResponseSchema>;