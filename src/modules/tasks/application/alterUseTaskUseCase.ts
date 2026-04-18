// modules/tasks/application/alterUseTaskUseCase.ts
import { taskRepository } from '../infrastructure/taskRepository';
import { UpdateTaskDTO } from './dtos/update-task.dto';


export class AlterUseTaskUseCase {
    async execute(taskId: string, userId: string, projectId: string, data: UpdateTaskDTO) {
        const member = await taskRepository.findMember(userId, projectId);

        // 🔒 só AUTH pode reatribuir task
        if (data.userId && member.role !== 'AUTH') {
            throw new Error('Only AUTH can change task assignee');
        }

        // 🔒 valida se o novo user pertence ao projeto
        if (data.userId) {
            const targetMember = await taskRepository.findMember(data.userId, projectId);

            if (!targetMember) {
                throw new Error('User is not part of this project');
            }
        }

        return taskRepository.update(taskId, data);
    }
}