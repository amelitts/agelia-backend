import { User } from '../user.entity';

export class UserResponseDto {
  id: number;

  static fromEntity(user: User): UserResponseDto {
    return {
      id: user.id,
    };
  }
}
