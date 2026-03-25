import { PartialType } from '@nestjs/mapped-types';
import { CreateEventDto } from './create-event.dto';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateEventDto extends PartialType(CreateEventDto) {
  @ApiPropertyOptional({
    example: 'Tech Meetup Barcelona',
    description: 'Updated title of the event (optional)',
  })
  title?: string;

  @ApiPropertyOptional({
    example: 'Updated networking event for developers',
    description: 'Updated description of the event (optional)',
  })
  description?: string;

  @ApiPropertyOptional({
    example: '2026-05-10T19:00:00.000Z',
    description: 'Updated date and time of the event (ISO 8601 format)',
  })
  eventDate?: string;
}
