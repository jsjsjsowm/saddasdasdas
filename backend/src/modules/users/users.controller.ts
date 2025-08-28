import {
  Controller,
  Get,
  Param,
  UseGuards,
  Request,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { ThrottlerGuard } from '@nestjs/throttler';
import { UsersService } from './users.service';
import { BaseResponseDto } from '../../common/dto/base.dto';

@ApiTags('users')
@Controller('users')
@UseGuards(ThrottlerGuard)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('profile')
  @ApiOperation({ summary: 'Get current user profile' })
  @ApiResponse({ status: 200, description: 'User profile retrieved' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiBearerAuth()
  async getProfile(@Request() req: any) {
    const userId = req.user?.sub;
    if (!userId) {
      return BaseResponseDto.error('Unauthorized');
    }

    const user = await this.usersService.findById(userId);
    if (!user) {
      return BaseResponseDto.error('User not found');
    }

    return BaseResponseDto.success(user, 'Profile retrieved');
  }

  @Get('stats')
  @ApiOperation({ summary: 'Get user statistics' })
  @ApiResponse({ status: 200, description: 'User stats retrieved' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiBearerAuth()
  async getUserStats(@Request() req: any) {
    const userId = req.user?.sub;
    if (!userId) {
      return BaseResponseDto.error('Unauthorized');
    }

    const stats = await this.usersService.getUserStats(userId);
    return BaseResponseDto.success(stats, 'Stats retrieved');
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get user by ID' })
  @ApiResponse({ status: 200, description: 'User found' })
  @ApiResponse({ status: 404, description: 'User not found' })
  async getUserById(@Param('id') id: string) {
    const user = await this.usersService.findById(id);
    if (!user) {
      return BaseResponseDto.error('User not found');
    }

    return BaseResponseDto.success(user, 'User found');
  }
}
