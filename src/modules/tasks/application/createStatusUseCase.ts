// modules/tasks/application/createStatusUseCase.ts
import { taskRepository } from '../infrastructure/taskRepository';
import { CreateStatusDTO } from './dtos/status.dto';

export class CreateStatusUseCase {
  async execute(data: CreateStatusDTO, userId: string, projectId: string) {
    const member = await taskRepository.findMember(userId, projectId);
    if (!member || member.role !== 'AUTH') {
      throw new Error('Only AUTH can create status');
    }

    const last = await taskRepository.findLastStatus(projectId);

    return taskRepository.createStatus({
      name: data.name,
      projectId,
      order: last ? last.order + 1 : 0
    });
  }
}