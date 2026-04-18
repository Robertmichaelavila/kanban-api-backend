// modules/tasks/application/updateStatusUseCase.ts
import { taskRepository } from '../infrastructure/taskRepository';
import { UpdateStatusDTO } from './dtos/status.dto';

export class UpdateStatusUseCase {
  async execute(statusId: string, userId: string, data: UpdateStatusDTO) {
    const status = await taskRepository.findStatusById(statusId);
    if (!status) throw new Error('Status not found');

    const member = await taskRepository.findMember(userId, status.projectId);
    if (!member || member.role !== 'AUTH') {
      throw new Error('Only AUTH can update status');
    }

    return taskRepository.updateStatus(statusId, data);
  }
}