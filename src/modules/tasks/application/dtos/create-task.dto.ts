import { z } from 'zod';

export const CreateTaskSchema = z.object({
  title: z.string().min(5).max(50),
  description: z.string().optional().nullable(),
  dueDate: z.coerce.date(),
  userId: z.string().uuid().optional(),
  statusId: z.string().uuid()
});

export type CreateTaskDTO = z.infer<typeof CreateTaskSchema>;