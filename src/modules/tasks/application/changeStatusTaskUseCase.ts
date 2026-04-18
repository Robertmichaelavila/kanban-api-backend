
import { prisma } from '@/infra/prisma/client';

export class CreateStatusUseCase {
  async execute(name: string, projectId: string) {

    const last = await prisma.taskStatus.findFirst({
      where: { projectId },
      orderBy: { order: 'desc' }
    });

    const order = last ? last.order + 1 : 0;

    return prisma.taskStatus.create({
      data: { name, projectId, order }
    });
  }
}