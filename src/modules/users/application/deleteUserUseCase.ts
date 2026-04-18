import { prisma } from '@/infra/prisma/client'

export class DeleteUserUseCase {
  async execute(userId: string) {
    const ownedProjects = await prisma.project.findMany({
      where: {
        members: {
          some: { userId, role: 'AUTH' }
        }
      },
      select: { id: true }
    });

    const ids = ownedProjects.map((p: any) => p.id);

    if (ids.length) {
      await prisma.$transaction([
        prisma.task.deleteMany({ where: { projectId: { in: ids } } }),
        prisma.projectMember.deleteMany({ where: { projectId: { in: ids } } }),
        prisma.project.deleteMany({ where: { id: { in: ids } } })
      ]);
    }

    await prisma.projectMember.deleteMany({
      where: { userId, role: 'MEMBER' }
    });

    return prisma.user.delete({ where: { id: userId } });
  }
}