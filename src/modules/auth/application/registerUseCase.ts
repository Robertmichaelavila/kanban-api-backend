// modules/auth/application/signupUseCase.ts
import bcrypt from 'bcryptjs';
import { userRepository } from '@/modules/users/infrastructure/userRepository';
import { SignupDTO } from './dtos/signup.dto';

export class SignupUseCase {
  async execute(data: SignupDTO) {
    const exists = await userRepository.findByEmail(data.email);

    if (exists) throw new Error('User already exists');

    const hash = await bcrypt.hash(data.password, 10);

    return userRepository.create({
      name: data.name,
      email: data.email,
      password: hash,
      role: 'AUTH'
    });
  }
}