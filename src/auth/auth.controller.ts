import {
  Controller,
  Post,
  Body,
  Get,
  Req,
  UseGuards,
  UnauthorizedException,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { AuthGuard } from '@nestjs/passport';

import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { Public } from './decorators/public.decorator';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Public()
  @Throttle({ default: { limit: 5, ttl: 60000 } })
  @Post('login')
  @ApiOperation({
    summary: 'Login with email and password',
    description:
      'Authenticates a user using email and password. Returns a JWT if credentials are valid.',
  })
  @ApiResponse({
    status: 200,
    description: 'Login successful, returns access_token',
  })
  @ApiResponse({
    status: 401,
    description: 'Invalid credentials',
  })
  login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto);
  }

  @Public()
  @Get('google')
  @UseGuards(AuthGuard('google'))
  @ApiOperation({
    summary: 'Login with Google',
    description: 'Redirects the user to Google OAuth2 authentication flow.',
  })
  googleAuth() {}

  @Public()
  @Get('google/callback')
  @UseGuards(AuthGuard('google'))
  @ApiOperation({
    summary: 'Google callback',
    description:
      'Endpoint where Google redirects after authentication. Creates or logs in the user and returns a JWT.',
  })
  @ApiResponse({
    status: 200,
    description: 'Google login successful, returns access_token',
  })
  @ApiResponse({
    status: 401,
    description: 'Google authentication failed',
  })
  googleAuthRedirect(@Req() req) {
    if (!req.user) {
      throw new UnauthorizedException('Google authentication failed');
    }

    return this.authService.loginWithGoogle(req.user);
  }
}
