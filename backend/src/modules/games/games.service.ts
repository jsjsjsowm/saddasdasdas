import { Injectable, NotFoundException, BadRequestException, Logger } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { RedisService } from '../../database/redis.service';
import { StartGameDto, EndGameDto } from './dto/start-game.dto';

@Injectable()
export class GamesService {
  private readonly logger = new Logger(GamesService.name);

  constructor(
    private prisma: PrismaService,
    private redis: RedisService,
  ) {}

  async startGame(userId: string, startGameDto: StartGameDto): Promise<any> {
    try {
      // Mock implementation - replace with actual Prisma calls after generation
      const gameSession = {
        id: `game_${Date.now()}`,
        userId,
        gameType: startGameDto.gameType,
        score: 0,
        duration: 0,
        completed: false,
        createdAt: new Date(),
      };

      // Cache active session in Redis
      await this.redis.set(
        `active_game:${userId}`,
        JSON.stringify(gameSession),
        3600, // 1 hour TTL
      );

      this.logger.log(`Game started for user ${userId}: ${gameSession.id}`);
      return gameSession;
    } catch (error) {
      this.logger.error('Failed to start game:', error);
      throw error;
    }
  }

  async endGame(sessionId: string, userId: string, endGameDto: EndGameDto): Promise<any> {
    try {
      // Mock implementation
      const updatedSession = {
        id: sessionId,
        userId,
        score: endGameDto.score,
        duration: endGameDto.duration,
        completed: true,
        updatedAt: new Date(),
      };

      // Remove from Redis cache
      await this.redis.del(`active_game:${userId}`);

      this.logger.log(`Game ended for user ${userId}: ${sessionId}, score: ${endGameDto.score}`);
      return updatedSession;
    } catch (error) {
      this.logger.error('Failed to end game:', error);
      throw error;
    }
  }

  async getLeaderboard(gameType?: string, limit = 10): Promise<any[]> {
    try {
      const cacheKey = `leaderboard:${gameType || 'all'}:${limit}`;
      
      // Try to get from cache first
      const cached = await this.redis.get(cacheKey);
      if (cached) {
        return JSON.parse(cached);
      }

      // Mock leaderboard data
      const leaderboard = [
        {
          id: '1',
          userId: 'user1',
          gameType: gameType || 'quick-tap',
          bestScore: 1500,
          totalGames: 10,
          rank: 1,
          user: {
            id: 'user1',
            firstName: 'John',
            lastName: 'Doe',
            username: 'johndoe',
          },
        },
      ];

      // Cache for 5 minutes
      await this.redis.set(cacheKey, JSON.stringify(leaderboard), 300);

      return leaderboard;
    } catch (error) {
      this.logger.error('Failed to get leaderboard:', error);
      throw error;
    }
  }

  async getUserGameHistory(userId: string, gameType?: string): Promise<any[]> {
    try {
      // Mock game history
      return [
        {
          id: 'session1',
          userId,
          gameType: gameType || 'quick-tap',
          score: 1200,
          duration: 60,
          completed: true,
          createdAt: new Date(),
        },
      ];
    } catch (error) {
      this.logger.error('Failed to get user game history:', error);
      throw error;
    }
  }
}
