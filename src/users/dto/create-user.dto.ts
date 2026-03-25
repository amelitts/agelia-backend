import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({
    example: 'newuser@agelia.com',
    description: 'Email for registering a new user',
  })
  @IsEmail()
  email: string;

  @ApiProperty({
    example: 'SecurePass123',
    description: 'Password for the new user (min 6 characters)',
  })
  @IsNotEmpty()
  @MinLength(6)
  password: string;
}
