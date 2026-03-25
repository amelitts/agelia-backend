import { User } from '../user.entity';
import { UserRole } from '../enums/user-role.enum';

export class UserResponseDto {
  id: number;
  email: string;
  role: UserRole;
  createdAt: Date;
  updatedAt: Date;

  static fromEntity(user: User): UserResponseDto {
    const dto = new UserResponseDto();

    dto.id = user.id;
    dto.email = user.email;
    dto.role = user.role;
    dto.createdAt = user.createdAt;
    dto.updatedAt = user.updatedAt;

    return dto;
  }
}
