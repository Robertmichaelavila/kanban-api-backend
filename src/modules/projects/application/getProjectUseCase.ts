// modules/projects/application/getProjectUseCase.ts
import { projectRepository } from '../infrastructure/projectRepository';

export class GetProjectUseCase {
  async execute(projectId: string, userId: string) {
    const exists = await projectRepository.exists(projectId);

    if (!exists) {
      throw new Error('Project not found');
    }

    const project = await projectRepository.findOne(projectId, userId);

    if (!project) {
      throw new Error('Access denied');
    }

    return project;
  }
}