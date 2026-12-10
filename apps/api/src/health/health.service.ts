import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

import { DatabaseService } from '../database/database.service.js';
import { RedisService } from '../redis/redis.service.js';
import type { Env } from '../config/env.schema.js';

@Injectable()
export class HealthService {
  constructor(
    private readonly databaseService: DatabaseService,
    private readonly redisService: RedisService,
    private readonly configService: ConfigService<Env, true>,
  ) {}

  async getReadiness() {
    const [postgres, redis] = await Promise.all([
      this.databaseService.ping(),
      this.redisService.ping(),
    ]);

    return {
      status: postgres && redis ? 'ready' : 'not_ready',

      service: 'paysync-api',

      environment: this.configService.getOrThrow('APP_ENV', { infer: true }),

      dependencies: {
        postgres: postgres ? 'up' : 'down',
        redis: redis ? 'up' : 'down',
      },

      timestamp: new Date().toISOString(),
    };
  }
}
