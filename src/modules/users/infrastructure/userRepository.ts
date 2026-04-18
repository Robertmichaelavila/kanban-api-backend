import { prisma } from '@/infra/prisma/client';

export const userRepository = {
  create(data: any) {
    return prisma.user.create({ data });
  },

  findByEmail(email: string) {
    return prisma.user.findUnique({ where: { email } });
  },

  findById(id: string) {
    return prisma.user.findUnique({ where: { id } });
  },

  findAll(page = 1, limit = 10) {
    const skip = (page - 1) * limit;
    return prisma.user.findMany({
      skip,
      take: limit,
      select: { id: true, name: true, email: true, role: true }
    });
  },

  updatePassword(id: string, password: string) {
    return prisma.user.update({
      where: { id },
      data: { password }
    });
  },

  delete(id: string) {
    return prisma.user.delete({ where: { id } });
  }
};