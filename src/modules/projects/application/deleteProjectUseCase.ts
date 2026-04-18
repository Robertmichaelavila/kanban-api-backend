// modules/projects/application/deleteProjectUseCase.ts
import { projectRepository } from '../infrastructure/projectRepository';

export class DeleteProjectUseCase {
  async execute(projectId: string, userId: string) {
    const auth = await projectRepository.findAuthMember(projectId, userId);

    if (!auth) {
      throw new Error('No permission to delete project');
    }

    await projectRepository.deleteWithRelations(projectId);

    return { message: 'Projeto deletado com sucesso' };
  }
}