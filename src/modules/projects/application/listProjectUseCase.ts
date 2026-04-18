// modules/projects/application/listProjectsUseCase.ts
import { projectRepository } from '../infrastructure/projectRepository';

export class ListProjectsUseCase {
  async execute(userId: string) {
    return projectRepository.findAll(userId);
  }
}