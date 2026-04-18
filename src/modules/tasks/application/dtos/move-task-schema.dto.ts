import { z } from 'zod';

export const MoveTaskSchema = z.object({
  statusId: z.string().uuid(),
  order: z.number().min(0),
});

export type MoveTaskDTO = z.infer<typeof MoveTaskSchema>;