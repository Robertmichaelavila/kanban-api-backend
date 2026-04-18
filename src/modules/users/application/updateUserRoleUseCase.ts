import { projectMemberRepository } from '../infrastructure/projectMemberRepository';
import { UpdateUserRoleDTO } from './dtos/update-user-role.dto';

export class UpdateUserRoleUseCase {
  async execute(userId: string, projectId: string, data: UpdateUserRoleDTO) {
    return projectMemberRepository.updateRole(userId, projectId, data.role);
  }
}