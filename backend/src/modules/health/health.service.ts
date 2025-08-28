import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { RedisService } from '../../database/redis.service';
import { MongoService } from '../../database/mongo.service';

@Injectable()
export class HealthService {
  private readonly logger = new Logger(HealthService.name);

  constructor(
    private prisma: PrismaService,
    private redis: RedisService,
    private mongo: MongoService,
  ) {}

  async getHealthStatus() {
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      version: process.env.npm_package_version || '1.0.0',
    };
  }

  async getDetailedHealthStatus() {
    const basicHealth = await this.getHealthStatus();
    
    // Check database connections
    const databaseHealth = await this.checkDatabaseConnections();
    
    return {
      ...basicHealth,
      databases: databaseHealth,
      memory: {
        used: process.memoryUsage().heapUsed,
        total: process.memoryUsage().heapTotal,
      },
      environment: process.env.NODE_ENV || 'development',
    };
  }

  private async checkDatabaseConnections() {
    const results = {
      postgresql: { status: 'unknown', error: null },
      redis: { status: 'unknown', error: null },
      mongodb: { status: 'unknown', error: null },
    };

    // Check PostgreSQL (Prisma)
    try {
      await this.prisma.$queryRaw`SELECT 1`;
      results.postgresql.status = 'connected';
    } catch (error) {
      results.postgresql.status = 'disconnected';
      results.postgresql.error = error.message;
      this.logger.error('PostgreSQL health check failed:', error);
    }

    // Check Redis
    try {
      await this.redis.ping();
      results.redis.status = 'connected';
    } catch (error) {
      results.redis.status = 'disconnected';
      results.redis.error = error.message;
      this.logger.error('Redis health check failed:', error);
    }

    // Check MongoDB
    try {
      const isConnected = await this.mongo.isConnected();
      results.mongodb.status = isConnected ? 'connected' : 'disconnected';
    } catch (error) {
      results.mongodb.status = 'disconnected';
      results.mongodb.error = error.message;
      this.logger.error('MongoDB health check failed:', error);
    }

    return results;
  }
}
