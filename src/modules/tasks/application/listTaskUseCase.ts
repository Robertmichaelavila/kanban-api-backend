// modules/tasks/application/listTasksUseCase.ts
import { taskRepository } from '../infrastructure/taskRepository';

export class ListTasksUseCase {
  async execute(userId: string, projectId: string) {
    const member = await taskRepository.findMember(userId, projectId);

    if (!member) throw new Error('Access denied');

    return taskRepository.findAll(projectId);
  }
}