import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { Request } from 'express';
import * as crypto from 'crypto';

export interface TelegramInitData {
  user?: {
    id: number;
    first_name: string;
    last_name?: string;
    username?: string;
    language_code?: string;
    is_premium?: boolean;
    photo_url?: string;
  };
  chat_type?: string;
  chat_instance?: string;
  start_param?: string;
  auth_date?: number;
  hash?: string;
}

export const TelegramAuth = createParamDecorator(
  (data: unknown, ctx: ExecutionContext): TelegramInitData | null => {
    const request = ctx.switchToHttp().getRequest<Request>();
    const initData = request.headers['x-telegram-init-data'] as string;

    if (!initData) {
      return null;
    }

    try {
      // Parse the init data
      const urlParams = new URLSearchParams(initData);
      const hash = urlParams.get('hash');
      urlParams.delete('hash');

      // Verify the data (in production, you should verify against bot token)
      const dataCheckString = Array.from(urlParams.entries())
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([key, value]) => `${key}=${value}`)
        .join('\n');

      const result: TelegramInitData = {};

      // Parse user data
      const userParam = urlParams.get('user');
      if (userParam) {
        result.user = JSON.parse(decodeURIComponent(userParam));
      }

      // Parse other parameters
      result.chat_type = urlParams.get('chat_type') || undefined;
      result.chat_instance = urlParams.get('chat_instance') || undefined;
      result.start_param = urlParams.get('start_param') || undefined;
      result.auth_date = urlParams.get('auth_date') ? parseInt(urlParams.get('auth_date')!) : undefined;
      result.hash = hash || undefined;

      return result;
    } catch (error) {
      return null;
    }
  },
);
