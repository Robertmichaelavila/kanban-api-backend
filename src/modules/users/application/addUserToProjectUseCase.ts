import bcrypt from 'bcryptjs';
import { userRepository } from '../infrastructure/userRepository';
import { projectMemberRepository } from '../infrastructure/projectMemberRepository';
import { AddUserToProjectDTO } from './dtos/add-user-to-project.dto';

export class AddUserToProjectUseCase {
  async execute(data: AddUserToProjectDTO & {projectId: string}) {
    let user = await userRepository.findByEmail(data.email);

    if (!user) {
      const hash = await bcrypt.hash('123456', 10);

      user = await userRepository.create({
        name: data.name || data.email.split('@')[0], // fallback name
        email: data.email,
        password: hash,
        role: 'MEMBER'
      });
    }

    const exists = await projectMemberRepository.find(user.id, data.projectId);

    if (exists) throw new Error('User already in project');

    return projectMemberRepository.create({
      userId: user.id,
      projectId: data.projectId,
      role: data.role
    });
  }
}