import { prisma } from '@/infra/prisma/client';

export const projectMemberRepository = {
  find(userId: string, projectId: string) {
    return prisma.projectMember.findUnique({
      where: {
        userId_projectId: { userId, projectId }
      }
    });
  },

  create(data: any) {
    return prisma.projectMember.create({ data });
  },

  delete(userId: string, projectId: string) {
    return prisma.projectMember.delete({
      where: {
        userId_projectId: { userId, projectId }
      }
    });
  },

  updateRole(userId: string, projectId: string, role: 'AUTH' | 'MEMBER') {
    return prisma.projectMember.update({
      where: {
        userId_projectId: { userId, projectId }
      },
      data: { role }
    });
  },

  deleteManyByUser(userId: string) {
    return prisma.projectMember.deleteMany({
      where: { userId }
    });
  }
};