import {
  Controller,
  Post,
  Get,
  Body,
  UseGuards,
  Request,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { ThrottlerGuard } from '@nestjs/throttler';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { BaseResponseDto } from '../../common/dto/base.dto';
import { TelegramAuth, TelegramInitData } from '../../common/decorators/telegram-auth.decorator';

@ApiTags('auth')
@Controller('auth')
@UseGuards(ThrottlerGuard)
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  @ApiOperation({ summary: 'Login with Telegram data' })
  @ApiResponse({ status: 200, description: 'Login successful' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async login(
    @Body() loginDto: LoginDto,
    @TelegramAuth() telegramData: TelegramInitData,
  ) {
    const result = await this.authService.login(loginDto);
    return BaseResponseDto.success(result, 'Login successful');
  }

  @Get('me')
  @ApiOperation({ summary: 'Get current user profile' })
  @ApiResponse({ status: 200, description: 'User profile retrieved' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiBearerAuth()
  async getProfile(@Request() req: any) {
    // This would need a JWT guard implementation
    const userId = req.user?.sub;
    if (!userId) {
      return BaseResponseDto.error('Unauthorized');
    }

    const user = await this.authService.validateUser(userId);
    if (!user) {
      return BaseResponseDto.error('User not found');
    }

    return BaseResponseDto.success(user, 'Profile retrieved');
  }

  @Post('refresh')
  @ApiOperation({ summary: 'Refresh access token' })
  @ApiResponse({ status: 200, description: 'Token refreshed' })
  @ApiResponse({ status: 401, description: 'Invalid refresh token' })
  async refresh(@Body('refreshToken') refreshToken: string) {
    // Implementation for refresh token logic
    return BaseResponseDto.success(null, 'Token refreshed');
  }
}
