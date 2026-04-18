import { z } from 'zod';

export const UpdateUserRoleSchema = z.object({
  role: z.enum(['AUTH', 'MEMBER']),
});

export type UpdateUserRoleDTO = z.infer<typeof UpdateUserRoleSchema>;