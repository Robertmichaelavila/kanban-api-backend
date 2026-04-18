// modules/tasks/application/reorderStatusUseCase.ts
import { taskRepository } from '../infrastructure/taskRepository';
import { ReorderStatusDTO } from './dtos/reorder-status.dto';

export class ReorderStatusUseCase {
  async execute(data: ReorderStatusDTO, userId: string, projectId: string) {

    console.log('--- REORDER STATUS START ---');
    console.log('USER:', userId);
    console.log('PROJECT:', projectId);
    console.log('BODY:', JSON.stringify(data));

    const member = await taskRepository.findMember(userId, projectId);
    console.log('MEMBER:', member);

    if (!member || member.role !== 'AUTH') {
      console.log('❌ NOT AUTHORIZED');
      throw new Error('Only AUTH can reorder status');
    }

    const statuses = await taskRepository.findStatuses(projectId);

    console.log('STATUSES FROM DB:', statuses);

    if (!statuses.length) {
      console.log('❌ NO STATUSES FOUND FOR PROJECT');
      throw new Error('No statuses found for this project');
    }

    const validIds = new Set(statuses.map(s => s.id));
    console.log('VALID IDS:', [...validIds]);

    const inputIds = data.statuses.map((s: any) =>
      typeof s === 'string' ? s : s.id
    );

    console.log('INPUT IDS:', inputIds);

    for (const id of inputIds) {
      if (!validIds.has(id)) {
        console.log('❌ INVALID ID:', id);
        throw new Error(`Status not found: ${id}`);
      }
    }

    const ordered = inputIds.map((id, index) => ({
      id,
      order: index
    }));

    console.log('ORDERED RESULT:', ordered);

    const result = await taskRepository.reorderStatus(ordered);

    console.log('✅ REORDER SUCCESS');
    console.log('--- REORDER STATUS END ---');

    return result;
  }
}