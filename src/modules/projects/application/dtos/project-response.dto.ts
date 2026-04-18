import { z } from 'zod';
import { TaskResponseSchema } from '@/modules/tasks/application/dtos/task-response.dto';

export const ProjectResponseSchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  createdAt: z.coerce.date(),

  members: z.array(
    z.object({
      id: z.string().uuid(),
      userId: z.string().uuid(),
      projectId: z.string().uuid(),
      role: z.enum(['AUTH', 'MEMBER']),
      user: z.object({
        id: z.string().uuid(),
        name: z.string(),
        email: z.string().email(),
        role: z.enum(['AUTH', 'MEMBER'])
      })
    })
  )
});

export type ProjectResponseDTO = z.infer<typeof ProjectResponseSchema>;