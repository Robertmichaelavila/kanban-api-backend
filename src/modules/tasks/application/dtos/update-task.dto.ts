import { z } from 'zod';

export const UpdateTaskSchema = z.object({
  title: z.string().min(1).max(200).optional(),
  description: z.string().optional().nullable(),
  dueDate: z.coerce.date().optional().nullable(),
  userId: z.string().uuid().optional(),

  statusId: z.string().uuid().optional(), // ✅ faltava
  order: z.number().int().min(0).optional() // ✅ importante pro kanban
});

export type UpdateTaskDTO = z.infer<typeof UpdateTaskSchema>;