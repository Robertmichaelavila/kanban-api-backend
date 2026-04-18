import bcrypt from 'bcryptjs';
import { userRepository } from '../infrastructure/userRepository';
import { ChangePasswordDTO } from './dtos/change-password.dto';

export class ChangePasswordUseCase {
  async execute(userId: string, data: ChangePasswordDTO) {
    const user = await userRepository.findById(userId);
    if (!user) throw new Error('User not found');

    const valid = await bcrypt.compare(data.currentPassword, user.password);
    if (!valid) throw new Error('Invalid password');

    const hashed = await bcrypt.hash(data.newPassword, 10);

    return userRepository.updatePassword(userId, hashed);
  }
}