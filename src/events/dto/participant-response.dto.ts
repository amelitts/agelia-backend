import { ApiProperty } from '@nestjs/swagger';

import { User } from '../../users/user.entity';

export class ParticipantResponseDto {
  @ApiProperty()
  id: number;

  @ApiProperty()
  email: string;

  static fromEntity(user: User): ParticipantResponseDto {
    const dto = new ParticipantResponseDto();

    dto.id = user.id;
    dto.email = user.email;

    return dto;
  }
}
