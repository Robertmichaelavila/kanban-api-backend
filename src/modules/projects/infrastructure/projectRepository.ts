import { prisma } from '@/infra/prisma/client';

type CreateProjectData = {
  name: string;
  normalizedName: string;
};

export const projectRepository = {
  create(data: CreateProjectData, userId: string) {
    return prisma.project.create({
      data: {
        name: data.name,
        normalizedName: data.normalizedName,
        members: {
          create: {
            userId,
            role: 'AUTH'
          }
        },
        statuses: {
          create: [
            { name: 'PENDING', order: 0 },
            { name: 'IN_PROGRESS', order: 1 },
            { name: 'DONE', order: 2 }
          ]
        }
      },
      include: {
        members: {
          include: {
            user: true
          }
        }
        // ❌ removido tasks
      }
    });
  },

  findByNormalizedName(normalizedName: string, userId: string) {
    return prisma.project.findFirst({
      where: {
        normalizedName,
        members: {
          some: { userId }
        }
      }
    });
  },

  findAll(userId: string) {
    return prisma.project.findMany({
      where: {
        members: {
          some: { userId }
        }
      },
      include: {
        members: {
          include: {
            user: {
              select: { id: true, name: true, email: true, role: true }
            }
          }
        }
      }
    });
  },

  findOne(projectId: string, userId: string) {
    return prisma.project.findFirst({
      where: {
        id: projectId,
        members: {
          some: { userId }
        }
      },
      include: {
        members: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                email: true,
                role: true
              }
            }
          }
        }
      }
    });
  },

  exists(projectId: string) {
    return prisma.project.findUnique({
      where: { id: projectId },
      select: { id: true }
    });
  },

  findAuthMember(projectId: string, userId: string) {
    return prisma.projectMember.findFirst({
      where: { projectId, userId, role: 'AUTH' }
    });
  },

  deleteWithRelations(projectId: string) {
    return prisma.$transaction([
      prisma.task.deleteMany({ where: { projectId } }),
      prisma.projectMember.deleteMany({ where: { projectId } }),
      prisma.taskStatus.deleteMany({ where: { projectId } }), // 🔥 faltava isso
      prisma.project.delete({ where: { id: projectId } })
    ]);
  }
};