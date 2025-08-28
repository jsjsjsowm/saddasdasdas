import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
  UseGuards,
  Request,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { ThrottlerGuard } from '@nestjs/throttler';
import { GamesService } from './games.service';
import { StartGameDto, EndGameDto } from './dto/start-game.dto';
import { BaseResponseDto } from '../../common/dto/base.dto';

@ApiTags('games')
@Controller('games')
@UseGuards(ThrottlerGuard)
export class GamesController {
  constructor(private readonly gamesService: GamesService) {}

  @Post('start')
  @ApiOperation({ summary: 'Start a new game session' })
  @ApiResponse({ status: 201, description: 'Game session started' })
  @ApiResponse({ status: 400, description: 'Bad request' })
  @ApiBearerAuth()
  async startGame(@Body() startGameDto: StartGameDto, @Request() req: any) {
    const userId = req.user?.sub;
    if (!userId) {
      return BaseResponseDto.error('Unauthorized');
    }

    const gameSession = await this.gamesService.startGame(userId, startGameDto);
    return BaseResponseDto.success(gameSession, 'Game session started');
  }

  @Post(':sessionId/end')
  @ApiOperation({ summary: 'End a game session' })
  @ApiResponse({ status: 200, description: 'Game session ended' })
  @ApiResponse({ status: 404, description: 'Game session not found' })
  @ApiBearerAuth()
  async endGame(
    @Param('sessionId') sessionId: string,
    @Body() endGameDto: EndGameDto,
    @Request() req: any,
  ) {
    const userId = req.user?.sub;
    if (!userId) {
      return BaseResponseDto.error('Unauthorized');
    }

    const gameSession = await this.gamesService.endGame(sessionId, userId, endGameDto);
    return BaseResponseDto.success(gameSession, 'Game session ended');
  }

  @Get('leaderboard')
  @ApiOperation({ summary: 'Get game leaderboard' })
  @ApiResponse({ status: 200, description: 'Leaderboard retrieved' })
  async getLeaderboard(
    @Query('gameType') gameType?: string,
    @Query('limit') limit?: number,
  ) {
    const leaderboard = await this.gamesService.getLeaderboard(gameType, limit);
    return BaseResponseDto.success(leaderboard, 'Leaderboard retrieved');
  }

  @Get('history')
  @ApiOperation({ summary: 'Get user game history' })
  @ApiResponse({ status: 200, description: 'Game history retrieved' })
  @ApiBearerAuth()
  async getUserGameHistory(
    @Query('gameType') gameType?: string,
    @Request() req?: any,
  ) {
    const userId = req.user?.sub;
    if (!userId) {
      return BaseResponseDto.error('Unauthorized');
    }

    const history = await this.gamesService.getUserGameHistory(userId, gameType);
    return BaseResponseDto.success(history, 'Game history retrieved');
  }
}
