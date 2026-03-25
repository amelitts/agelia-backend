import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEmail, IsOptional, IsString, MinLength } from 'class-validator';

export class UpdateUserDto {
  @ApiPropertyOptional({
    example: 'updated@agelia.com',
    description: 'New email for the user (optional)',
  })
  @IsOptional()
  @IsEmail()
  email?: string;

  @ApiPropertyOptional({
    example: 'NewPassword123',
    description: 'New password for the user (min 6 characters)',
  })
  @IsOptional()
  @IsString()
  @MinLength(6)
  password?: string;
}
