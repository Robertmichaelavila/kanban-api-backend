// modules/tasks/application/deleteStatusUseCase.ts
import { taskRepository } from '../infrastructure/taskRepository';

export class DeleteStatusUseCase {
  async execute(statusId: string, userId: string) {
    const status = await taskRepository.findStatusById(statusId);
    if (!status) throw new Error('Status not found');

    const member = await taskRepository.findMember(userId, status.projectId);
    if (!member || member.role !== 'AUTH') {
      throw new Error('Only AUTH can delete status');
    }

    await taskRepository.deleteStatus(statusId);

    return { message: 'Status deleted' };
  }
}