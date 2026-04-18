// modules/auth/application/signinUseCase.ts
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { userRepository } from '@/modules/users/infrastructure/userRepository';
import { SigninDTO } from './dtos/signin.dto';

const JWT_SECRET = process.env.JWT_SECRET!;

export class SigninUseCase {
  async execute(data: SigninDTO) {
    const user = await userRepository.findByEmail(data.email);

    if (!user) throw new Error('User not found');

    const valid = await bcrypt.compare(data.password, user.password);
    if (!valid) throw new Error('Invalid password');

    const token = jwt.sign({ id: user.id }, JWT_SECRET, {
      expiresIn: '1h'
    });

    return { user, token };
  }
}