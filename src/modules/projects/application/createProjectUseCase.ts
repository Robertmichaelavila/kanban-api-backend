// modules/projects/application/createProjectUseCase.ts
import { Project } from '../domain/Project';
import { ProjectAlreadyExistsError } from '@/shared/errors/appError';
import { projectRepository } from '../infrastructure/projectRepository';
import { CreateProjectDTO } from './dtos/create-project.dto';

export class CreateProjectUseCase {
  async execute(data: CreateProjectDTO, userId: string) {
    const normalized = data.name.trim().toLowerCase();

    const exists = await projectRepository.findByNormalizedName(normalized, userId);

    if (exists) { throw new ProjectAlreadyExistsError(); }

    const project = new Project(data.name, normalized);

    return projectRepository.create({
      name: project.name, // bonito
      normalizedName: project.normalizedName // controle
    }, userId);
  }
}