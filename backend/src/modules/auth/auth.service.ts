import { Injectable, UnauthorizedException, Logger } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import { LoginDto } from './dto/login.dto';
import { User } from '@prisma/client';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private jwtService: JwtService,
    private usersService: UsersService,
  ) {}

  async login(loginDto: LoginDto): Promise<{ user: User; accessToken: string }> {
    try {
      // Find or create user
      let user = await this.usersService.findByTelegramId(loginDto.telegramId);

      if (!user) {
        user = await this.usersService.create({
          telegramId: BigInt(loginDto.telegramId),
          firstName: loginDto.firstName,
          lastName: loginDto.lastName,
          username: loginDto.username,
          languageCode: loginDto.languageCode,
          isPremium: loginDto.isPremium || false,
          photoUrl: loginDto.photoUrl,
        });
        this.logger.log(`New user created: ${user.id}`);
      } else {
        // Update user info
        user = await this.usersService.update(user.id, {
          firstName: loginDto.firstName,
          lastName: loginDto.lastName,
          username: loginDto.username,
          languageCode: loginDto.languageCode,
          isPremium: loginDto.isPremium,
          photoUrl: loginDto.photoUrl,
        });
        this.logger.log(`User updated: ${user.id}`);
      }

      // Generate JWT token
      const payload = { sub: user.id, telegramId: user.telegramId.toString() };
      const accessToken = this.jwtService.sign(payload);

      return { user, accessToken };
    } catch (error) {
      this.logger.error('Login failed:', error);
      throw new UnauthorizedException('Login failed');
    }
  }

  async validateUser(userId: string): Promise<User | null> {
    try {
      return await this.usersService.findById(userId);
    } catch (error) {
      this.logger.error('User validation failed:', error);
      return null;
    }
  }

  async verifyToken(token: string): Promise<any> {
    try {
      return this.jwtService.verify(token);
    } catch (error) {
      throw new UnauthorizedException('Invalid token');
    }
  }
}
