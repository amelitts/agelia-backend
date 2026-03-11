import { ApiProperty } from '@nestjs/swagger';

import { Event } from '../event.entity';
import { UserResponseDto } from '../../users/dto/user-response.dto';

export class EventResponseDto {
  @ApiProperty()
  id: number;

  @ApiProperty()
  title: string;

  @ApiProperty()
  description: string;

  @ApiProperty()
  eventDate: Date;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty({ type: () => UserResponseDto })
  creator: UserResponseDto;

  static fromEntity(event: Event): EventResponseDto {
    const dto = new EventResponseDto();

    dto.id = event.id;
    dto.title = event.title;
    dto.description = event.description;
    dto.eventDate = event.eventDate;
    dto.createdAt = event.createdAt;

    if (event.creator) {
      dto.creator = UserResponseDto.fromEntity(event.creator);
    }

    return dto;
  }
}
