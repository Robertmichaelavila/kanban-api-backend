import { z } from 'zod';

export const CreateProjectSchema = z.object({
  name: z.string().min(1).max(150)
});

export type CreateProjectDTO = z.infer<typeof CreateProjectSchema>;