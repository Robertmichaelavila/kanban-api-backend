import { z } from 'zod';

export const ReorderStatusSchema = z.object({
  statuses: z.array(z.string().uuid())
});

export type ReorderStatusDTO = z.infer<typeof ReorderStatusSchema>;