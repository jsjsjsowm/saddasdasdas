import { Injectable, NotFoundException, Logger } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { User, Prisma } from '@prisma/client';

@Injectable()
export class UsersService {
  private readonly logger = new Logger(UsersService.name);

  constructor(private prisma: PrismaService) {}

  async create(data: Prisma.UserCreateInput): Promise<User> {
    try {
      return await this.prisma.user.create({ data });
    } catch (error) {
      this.logger.error('Failed to create user:', error);
      throw error;
    }
  }

  async findById(id: string): Promise<User | null> {
    try {
      return await this.prisma.user.findUnique({
        where: { id },
      });
    } catch (error) {
      this.logger.error(`Failed to find user by id ${id}:`, error);
      throw error;
    }
  }

  async findByTelegramId(telegramId: number): Promise<User | null> {
    try {
      return await this.prisma.user.findUnique({
        where: { telegramId: BigInt(telegramId) },
      });
    } catch (error) {
      this.logger.error(`Failed to find user by telegram id ${telegramId}:`, error);
      throw error;
    }
  }

  async update(id: string, data: Prisma.UserUpdateInput): Promise<User> {
    try {
      return await this.prisma.user.update({
        where: { id },
        data,
      });
    } catch (error) {
      this.logger.error(`Failed to update user ${id}:`, error);
      throw error;
    }
  }

  async delete(id: string): Promise<User> {
    try {
      return await this.prisma.user.delete({
        where: { id },
      });
    } catch (error) {
      this.logger.error(`Failed to delete user ${id}:`, error);
      throw error;
    }
  }

  async findAll(skip = 0, take = 10): Promise<User[]> {
    try {
      return await this.prisma.user.findMany({
        skip,
        take,
        orderBy: { createdAt: 'desc' },
      });
    } catch (error) {
      this.logger.error('Failed to find users:', error);
      throw error;
    }
  }

  async getUserStats(userId: string) {
    try {
      const user = await this.findById(userId);
      if (!user) {
        throw new NotFoundException('User not found');
      }

      const [totalGames, bestScore, leaderboardPosition] = await Promise.all([
        this.prisma.gameSession.count({
          where: { userId, completed: true },
        }),
        this.prisma.gameSession.findFirst({
          where: { userId, completed: true },
          orderBy: { score: 'desc' },
          select: { score: true },
        }),
        this.prisma.leaderboard.findFirst({
          where: { userId },
          orderBy: { rank: 'asc' },
          select: { rank: true },
        }),
      ]);

      return {
        user,
        stats: {
          totalGames,
          bestScore: bestScore?.score || 0,
          rank: leaderboardPosition?.rank || null,
        },
      };
    } catch (error) {
      this.logger.error(`Failed to get user stats for ${userId}:`, error);
      throw error;
    }
  }
}
