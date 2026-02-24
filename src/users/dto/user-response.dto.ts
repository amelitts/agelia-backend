import { User } from '../user.entity';

export class UserResponseDto {
  id: number;
  email: string;
  role: string;

  static fromEntity(user: User): UserResponseDto {
    const dto = new UserResponseDto();
    dto.id = user.id;
    dto.email = user.email;
    dto.role = user.role;
    return dto;
  }
}
