import { z } from 'zod';

export const TaskResponseSchema = z.object({
  id: z.string().uuid(),
  title: z.string(),
  description: z.string().nullable(),
  dueDate: z.coerce.date(),
  createdAt: z.date(),
  updatedAt: z.date(),
  projectId: z.string().uuid(),
  userId: z.string().uuid(),
  statusId: z.string().uuid(),
  status: z.object({
    id: z.string().uuid(),
    name: z.string(),
    order: z.number()
  }),
  user: z.object({
    id: z.string().uuid(),
    name: z.string(),
    email: z.string().email(),
  }).optional(),
});

export type TaskResponse = z.infer<typeof TaskResponseSchema>;