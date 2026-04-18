// modules/users/application/getMeUseCase.ts
import { userRepository } from '../infrastructure/userRepository';

export class GetMeUseCase {
  async execute(userId: string) {
    const user = await userRepository.findById(userId);
    if (!user) throw new Error('User not found');
    return user;
  }
}