// modules/tasks/application/updateTaskUseCase.ts
import { taskRepository } from '../infrastructure/taskRepository';
import { UpdateTaskDTO } from './dtos/update-task.dto';

export class UpdateTaskUseCase {
  async execute(taskId: string, userId: string, projectId: string, data: UpdateTaskDTO) {

    const member = await taskRepository.findMember(userId, projectId);
    if (!member) throw new Error('Access denied');

    if (data.userId && member.role !== 'AUTH') {
      throw new Error('Only AUTH can change task assignee');
    }

    if (data.userId) {
      const targetMember = await taskRepository.findMember(data.userId, projectId);
      if (!targetMember) throw new Error('User is not part of this project');
    }

    if (data.statusId) {
      const status = await taskRepository.findStatus(data.statusId, projectId);
      if (!status) throw new Error('Invalid status');
    }

    return taskRepository.update(taskId, data);
  }
}