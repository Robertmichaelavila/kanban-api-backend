import { projectMemberRepository } from '../infrastructure/projectMemberRepository';

export class RemoveUserFromProjectUseCase {
  async execute(userId: string, projectId: string) {
    return projectMemberRepository.delete(userId, projectId);
  }
}