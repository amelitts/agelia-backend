import {
  Injectable,
  UnauthorizedException,
  BadRequestException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

import { UsersService } from '../users/users.service';
import { LoginDto } from './dto/login.dto';
import { CreateUserDto } from '../users/dto/create-user.dto';
import { MailService } from '../mail/mail.service';

interface JwtPayload {
  sub: number;
  role: string;
  email?: string;
}

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    private readonly mailService: MailService,
  ) {}

  private generateToken(user: { id: number; role: string }) {
    const payload: JwtPayload = {
      sub: user.id,
      role: user.role,
    };

    return {
      access_token: this.jwtService.sign(payload),
    };
  }

  async login(loginDto: LoginDto) {
    const { email, password } = loginDto;

    const user = await this.usersService.findByEmail(email);

    if (!user || !(await bcrypt.compare(password, user.password))) {
      throw new UnauthorizedException('Invalid credentials');
    }

    return this.generateToken(user);
  }

  async loginWithGoogle(googleUser: { email: string }) {
    const { email } = googleUser;

    let user = await this.usersService.findByEmail(email);

    if (!user) {
      try {
        user = await this.usersService.create({
          email,
          password: Math.random().toString(36),
        });
      } catch {
        user = await this.usersService.findByEmail(email);
      }
    }

    if (!user) {
      throw new UnauthorizedException('Google login failed');
    }

    return this.generateToken(user);
  }

  async register(createUserDto: CreateUserDto) {
    const user = await this.usersService.create(createUserDto);

    return {
      id: user.id,
      email: user.email,
      role: user.role,
    };
  }

  async forgotPassword(email: string) {
    const user = await this.usersService.findByEmail(email);

    if (user) {
      const token = this.jwtService.sign(
        {
          sub: user.id,
          email: user.email,
        },
        {
          expiresIn: '15m',
        },
      );

      console.info(`Reset password token for ${email}: ${token}`);

      const resetUrl = `${process.env.FRONT_URL}/reset-password?token=${token}`;

      await this.mailService.sendMail(
        user.email,
        'Recuperar contraseña',
        `
          <p>Hola,</p>
          <p>Hemos recibido una solicitud para restablecer tu contraseña.</p>
          <p>Puedes hacerlo en el siguiente enlace:</p>
          <p><a href="${resetUrl}">Restablecer contraseña</a></p>
          <p>Si no has sido tú, puedes ignorar este mensaje.</p>
        `,
      );
    }

    return {
      message: 'If the email exists, a reset link has been sent',
    };
  }

  async resetPassword(
    token: string,
    newPassword: string,
    confirmPassword: string,
  ) {
    let payload: JwtPayload;

    try {
      payload = this.jwtService.verify(token);
    } catch {
      throw new UnauthorizedException('Invalid or expired token');
    }

    const user = await this.usersService.findOne(payload.sub);

    if (!user || user.email !== payload.email) {
      throw new UnauthorizedException('Invalid token');
    }

    if (newPassword !== confirmPassword) {
      throw new BadRequestException('Passwords do not match');
    }

    await this.usersService.update(user.id, {
      password: newPassword,
    });

    return {
      message: 'Password updated successfully',
    };
  }
}
