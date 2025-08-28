import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { HealthService } from './health.service';
import { BaseResponseDto } from '../../common/dto/base.dto';

@ApiTags('Health')
@Controller('health')
export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  @Get()
  @ApiOperation({ summary: 'Health check endpoint' })
  @ApiResponse({
    status: 200,
    description: 'Service is healthy',
    type: BaseResponseDto,
  })
  async getHealth() {
    const healthData = await this.healthService.getHealthStatus();
    return BaseResponseDto.success(healthData, 'Service is healthy');
  }

  @Get('detailed')
  @ApiOperation({ summary: 'Detailed health check with database status' })
  @ApiResponse({
    status: 200,
    description: 'Detailed health information',
    type: BaseResponseDto,
  })
  async getDetailedHealth() {
    const healthData = await this.healthService.getDetailedHealthStatus();
    return BaseResponseDto.success(healthData, 'Detailed health check completed');
  }
}
