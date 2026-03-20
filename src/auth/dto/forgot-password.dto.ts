import { IsEmail } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class ForgotPasswordDto {
  @ApiProperty({
    example: 'recover@agelia.com',
    description: 'Email to receive password reset instructions',
  })
  @IsEmail()
  email: string;
}
