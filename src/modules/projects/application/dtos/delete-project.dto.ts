import { z } from 'zod';

export const DeleteProjectParamsSchema = z.object({
  id: z.string().uuid()
});