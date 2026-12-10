import { Injectable, Logger, OnApplicationShutdown } from '@nestjs/common';

import { ConfigService } from '@nestjs/config';
import { Redis } from 'ioredis';

import type { Env } from '../config/env.schema.js';

@Injectable()
export class RedisService implements OnApplicationShutdown {
  private readonly logger = new Logger(RedisService.name);

  private readonly client: Redis;

  constructor(configService: ConfigService<Env, true>) {
    const redisUrl = configService.getOrThrow('REDIS_URL', { infer: true });

    this.client = new Redis(redisUrl, {
      lazyConnect: true,
      connectTimeout: 5000,
      commandTimeout: 3000,
      maxRetriesPerRequest: 1,
      enableOfflineQueue: false,

      retryStrategy: (times) => Math.min(times * 200, 3000),
    });

    this.client.on('error', () => {
      this.logger.warn('Redis connection error');
    });

    this.client.on('ready', () => {
      this.logger.log('Redis connection ready');
    });

    void this.client.connect().catch(() => {
      this.logger.warn('Initial Redis connection failed');
    });
  }

  getClient(): Redis {
    return this.client;
  }

  async ping(): Promise<boolean> {
    try {
      if (this.client.status !== 'ready') {
        return false;
      }

      return (await this.client.ping()) === 'PONG';
    } catch {
      return false;
    }
  }

  onApplicationShutdown(): void {
    this.client.disconnect();

    this.logger.log('Redis connection closed');
  }
}
