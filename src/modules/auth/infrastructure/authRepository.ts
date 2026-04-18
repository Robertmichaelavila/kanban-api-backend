import { prisma } from '@/infra/prisma/client';

export const userRepository = {
  create(data: any) {
    return prisma.user.create({ data });
  },

  findByEmail(email: string) {
    return prisma.user.findUnique({ where: { email } });
  }
};