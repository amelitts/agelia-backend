import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class LoginDto {
  @ApiProperty({
    example: 'user@agelia.com',
    description: 'Email of an already registered user',
  })
  @IsEmail()
  email: string;

  @ApiProperty({
    example: 'UserPassword123',
    description: 'User password (min 6 characters)',
  })
  @IsNotEmpty()
  @MinLength(6)
  password: string;
}
