// modules/tasks/application/createTaskUseCase.ts
import { taskRepository } from '../infrastructure/taskRepository';
import { CreateTaskDTO } from './dtos/create-task.dto';

export class CreateTaskUseCase {
  async execute(data: CreateTaskDTO & { projectId: string; userId: string }) {

    const member = await taskRepository.findMember(data.userId, data.projectId);
    if (!member) throw new Error('User not in project');

    const status = await taskRepository.findStatus(data.statusId, data.projectId);
    if (!status) throw new Error('Invalid status');

    const lastTask = await taskRepository.findLastByStatus(data.statusId);

    const order = lastTask ? lastTask.order + 1 : 0;

    return taskRepository.create({
      title: data.title,
      description: data.description ?? null,
      dueDate: data.dueDate ?? new Date(), // 🔥 corrigido
      projectId: data.projectId,
      userId: data.userId,
      statusId: data.statusId,
      order
    });
  }
}