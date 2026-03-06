import { ApiProperty } from '@nestjs/swagger';
import { UserResponseDto } from './user-response.dto';

export class PaginatedUsersResponseDto {
  @ApiProperty({ example: 2, description: 'Total number of users' })
  total: number;

  @ApiProperty({ example: 1, description: 'Current page' })
  page: number;

  @ApiProperty({ example: 10, description: 'Page size' })
  pageSize: number;

  @ApiProperty({ type: [UserResponseDto] })
  data: UserResponseDto[];
}
