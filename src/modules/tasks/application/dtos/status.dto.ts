// modules/tasks/application/dtos/status.dto.ts
import { z } from 'zod';

export const TaskStatusResponseSchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  order: z.number(),
  projectId: z.string().uuid()
});

export const CreateStatusSchema = z.object({
  name: z.string().min(1).max(50)
});

export const UpdateStatusSchema = z.object({
  name: z.string().min(1).max(50).optional(),
  order: z.number().optional()
});

export type CreateStatusDTO = z.infer<typeof CreateStatusSchema>;
export type UpdateStatusDTO = z.infer<typeof UpdateStatusSchema>;