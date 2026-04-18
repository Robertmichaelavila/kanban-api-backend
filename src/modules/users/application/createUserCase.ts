import { userRepository } from '../infrastructure/userRepository';
import { User } from '../domain/User';
import { CreateUserDTO } from './dtos/create-user.dto';

export class CreateUserUseCase {
  async execute(data: CreateUserDTO) {
    const user = new User(
      data.name,
      data.email,
      data.password,
      data.role
    );

    return userRepository.create(user);
  }
}