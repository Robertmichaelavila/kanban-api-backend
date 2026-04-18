// modules/tasks/application/listStatusUseCase.ts
import { taskRepository } from '../infrastructure/taskRepository';

export class ListStatusUseCase {
  async execute(userId: string, projectId: string) {
    const member = await taskRepository.findMember(userId, projectId);
    if (!member) throw new Error('Access denied');

    return taskRepository.findStatuses(projectId);
  }
}