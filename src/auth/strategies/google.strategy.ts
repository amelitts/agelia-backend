import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy, Profile } from 'passport-google-oauth20';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class GoogleStrategy extends PassportStrategy(Strategy, 'google') {
  constructor(private readonly configService: ConfigService) {
    const clientID = configService.get<string>('auth.google.clientId');
    const clientSecret = configService.get<string>('auth.google.clientSecret');
    const callbackURL = configService.get<string>('auth.google.callbackUrl');

    if (!clientID || !clientSecret || !callbackURL) {
      throw new Error('Google OAuth config is not properly defined');
    }

    super({
      clientID,
      clientSecret,
      callbackURL,
      scope: ['email', 'profile'],
    });
  }

  validate(accessToken: string, refreshToken: string, profile: Profile) {
    if (!profile.emails || profile.emails.length === 0) {
      throw new Error('No email found in Google profile');
    }

    return {
      email: profile.emails[0].value,
    };
  }
}
