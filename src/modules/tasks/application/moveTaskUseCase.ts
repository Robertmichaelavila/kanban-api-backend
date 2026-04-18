// modules/tasks/application/moveTaskUseCase.ts
import { taskRepository } from '../infrastructure/taskRepository';
import { MoveTaskDTO } from './dtos/move-task-schema.dto';

export class MoveTaskUseCase {
  async execute(
    taskId: string,
    userId: string,
    projectId: string,
    data: MoveTaskDTO
  ) {
    const member = await taskRepository.findMember(userId, projectId);
    if (!member) throw new Error('Access denied');

    const task = await taskRepository.findById(taskId);
    if (!task) throw new Error('Task not found');

    const targetStatus = await taskRepository.findStatus(data.statusId, projectId);
    if (!targetStatus) throw new Error('Invalid status');

    // 🔹 MESMA COLUNA
    if (task.statusId === data.statusId) {
      await taskRepository.reorderTasks(
        projectId,
        task.statusId,
        task.order,
        data.order
      );
    } 
    // 🔹 MUDANDO DE COLUNA
    else {
      // 1. fecha buraco na coluna antiga
      await taskRepository.reorderTasks(
        projectId,
        task.statusId,
        task.order,
        await taskRepository.countByStatus(task.statusId) - 1
      );

      // 2. abre espaço na nova coluna
      await taskRepository.shiftTasks(
        projectId,
        data.statusId,
        data.order
      );
    }

    // 3. atualiza task
    return taskRepository.update(taskId, {
      statusId: data.statusId,
      order: data.order
    });
  }
}