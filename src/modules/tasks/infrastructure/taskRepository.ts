// modules/tasks/infrastructure/taskRepository.ts
import { prisma } from '@/infra/prisma/client';
import { CreateTaskDTO } from '../application/dtos';

export const taskRepository = {
  create(data: CreateTaskDTO & { projectId: string; userId: string; statusId: string; order: number }) {
    return prisma.task.create({ 
      data,
      include: {
        user: {
          select: { id: true, name: true, email: true }
        },
        status: true
      }
    });
  },

  findById(taskId: string) {
    return prisma.task.findUnique({
      where: { id: taskId }
    });
  },

  findByProject(projectId: string) {
    return prisma.taskStatus.findMany({
      where: { projectId },
      orderBy: { order: 'asc' },
      include: {
        tasks: {
          include: {
            user: {
              select: { id: true, name: true, email: true }
            }
          }
        }
      }
    });
  },

  findStatusesByIds(ids: string[]) {
    return prisma.taskStatus.findMany({
      where: {
        id: { in: ids }
      }
    });
  },

  findLastByStatus(statusId: string) {
    return prisma.task.findFirst({
      where: { statusId },
      orderBy: { order: 'desc' }
    });
  },

  findAll(projectId: string) {
    return prisma.task.findMany({
      where: { projectId },
      include: {
        status: true, // 🔥 obrigatório
        user: {
          select: {
            id: true,
            name: true,
            email: true
          }
        }
      },
      orderBy: [
        { status: { order: 'asc' } }, // ordena colunas
        { order: 'asc' }              // ordena dentro da coluna
      ]
    });
  },

  findMember(userId: string, projectId: string) {
    return prisma.projectMember.findUnique({
      where: {
        userId_projectId: { userId, projectId }
      }
    });
  },

  findByStatus(statusId: string) {
    return prisma.task.findMany({
      where: { statusId },
      orderBy: { order: 'asc' }
    });
  },

  findStatus(statusId: string, projectId: string) {
    return prisma.taskStatus.findFirst({
      where: { id: statusId, projectId }
    });
  },

  update(taskId: string, data: any) {
    return prisma.task.update({
      where: { id: taskId },
      data: {
        ...(data.title !== undefined && { title: data.title }),
        ...(data.description !== undefined && { description: data.description }),
        ...(data.dueDate !== undefined && { dueDate: data.dueDate }),
        ...(data.statusId !== undefined && { statusId: data.statusId }),
        ...(data.userId !== undefined && { userId: data.userId }),
        ...(data.order !== undefined && { order: data.order }),
      },
      include: {
        status: true,
        user: {
          select: { id: true, name: true, email: true }
        }
      }
    });
  },

  reorderTasks(projectId: string, statusId: string, from: number, to: number) {
    if (from < to) {
      return prisma.task.updateMany({
        where: {
          projectId,
          statusId,
          order: { gt: from, lte: to }
        },
        data: { order: { decrement: 1 } }
      });
    }

    return prisma.task.updateMany({
      where: {
        projectId,
        statusId,
        order: { gte: to, lt: from }
      },
      data: { order: { increment: 1 } }
    });
  },

  findStatuses(projectId: string) {
    return prisma.taskStatus.findMany({
      where: { projectId },
      orderBy: { order: 'asc' }
    });
  },

  findLastStatus(projectId: string) {
    return prisma.taskStatus.findFirst({
      where: { projectId },
      orderBy: { order: 'desc' }
    });
  },

  createStatus(data: { name: string; projectId: string; order: number }) {
    return prisma.taskStatus.create({ data });
  },

  updateStatus(statusId: string, data: any) {
    return prisma.taskStatus.update({
      where: { id: statusId },
      data
    });
  },

  deleteStatus(statusId: string) {
    return prisma.taskStatus.delete({
      where: { id: statusId }
    });
  },

  findStatusById(statusId: string) {
    return prisma.taskStatus.findUnique({
      where: { id: statusId }
    });
  },

  // modules/tasks/infrastructure/taskRepository.ts
  reorderStatus(statuses: { id: string; order: number }[]) {
    return prisma.$transaction(
      statuses.map(s =>
        prisma.taskStatus.update({
          where: { id: s.id },
          data: { order: s.order }
        })
      )
    );
  },

  countByStatus(statusId: string) {
    return prisma.task.count({
      where: { statusId }
    });
  },

  shiftTasks(projectId: string, statusId: string, from: number) {
    return prisma.task.updateMany({
      where: {
        projectId,
        statusId,
        order: { gte: from }
      },
      data: {
        order: { increment: 1 }
      }
    });
  },
};