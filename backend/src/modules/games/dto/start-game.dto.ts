import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, IsObject } from 'class-validator';

export class StartGameDto {
  @ApiProperty({ description: 'Type of game to start' })
  @IsString()
  gameType: string;

  @ApiProperty({ description: 'Additional game metadata', required: false })
  @IsOptional()
  @IsObject()
  metadata?: any;
}

export class EndGameDto {
  @ApiProperty({ description: 'Final game score' })
  score: number;

  @ApiProperty({ description: 'Game duration in seconds' })
  duration: number;

  @ApiProperty({ description: 'Additional game metadata', required: false })
  @IsOptional()
  @IsObject()
  metadata?: any;
}
