import { z } from 'zod';

export const AddUserToProjectSchema = z.object({
  email: z.string().email(),
  name: z.string().optional(), // se não existir, criamos usuário com nome e senha padrão
  role: z.enum(['AUTH', 'MEMBER']).default('MEMBER'),
});

export type AddUserToProjectDTO = z.infer<typeof AddUserToProjectSchema>;