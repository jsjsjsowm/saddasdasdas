import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNumber, IsOptional, IsBoolean } from 'class-validator';

export class LoginDto {
  @ApiProperty({ description: 'Telegram user ID' })
  @IsNumber()
  telegramId: number;

  @ApiProperty({ description: 'User first name' })
  @IsString()
  firstName: string;

  @ApiProperty({ description: 'User last name', required: false })
  @IsOptional()
  @IsString()
  lastName?: string;

  @ApiProperty({ description: 'Telegram username', required: false })
  @IsOptional()
  @IsString()
  username?: string;

  @ApiProperty({ description: 'User language code', required: false })
  @IsOptional()
  @IsString()
  languageCode?: string;

  @ApiProperty({ description: 'Is premium user', required: false })
  @IsOptional()
  @IsBoolean()
  isPremium?: boolean;

  @ApiProperty({ description: 'Profile photo URL', required: false })
  @IsOptional()
  @IsString()
  photoUrl?: string;
}
