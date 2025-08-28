import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { Connection } from 'mongoose';

@Injectable()
export class MongoService {
  private readonly logger = new Logger(MongoService.name);
  private connection: Connection;

  constructor(private configService: ConfigService) {}

  getConnectionString(): string {
    return this.configService.get<string>('MONGODB_URL');
  }

  onConnectionReady(connection: Connection) {
    this.connection = connection;
    this.logger.log('✅ Connected to MongoDB database');

    connection.on('error', (error) => {
      this.logger.error('❌ MongoDB connection error:', error);
    });

    connection.on('disconnected', () => {
      this.logger.warn('🔌 MongoDB disconnected');
    });
  }

  async isConnected(): Promise<boolean> {
    try {
      return this.connection?.readyState === 1;
    } catch (error) {
      this.logger.error('Error checking MongoDB connection:', error);
      return false;
    }
  }

  async onModuleDestroy() {
    try {
      await this.connection.close();
      this.logger.log('MongoDB connection closed');
    } catch (error) {
      this.logger.error('Error closing MongoDB connection:', error);
    }
  }
}
