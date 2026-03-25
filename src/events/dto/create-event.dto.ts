import { IsString, IsDateString, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateEventDto {
  @ApiProperty({
    example: 'Tech Meetup Madrid',
    description: 'Title of the event',
  })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({
    example: 'Networking event for developers and tech enthusiasts',
    description: 'Detailed description of the event',
  })
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiProperty({
    example: '2026-04-15T18:00:00.000Z',
    description:
      'Date and time when the event will take place (ISO 8601 format)',
  })
  @IsDateString()
  @IsNotEmpty()
  eventDate: string;
}
