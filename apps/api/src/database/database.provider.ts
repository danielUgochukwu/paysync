import { Logger } from '@nestjs/common';
import type { Provider } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createDatabase } from '@paysync/db';

import type { Env } from '../config/env.schema.js';
import { DATABASE_CONNECTION } from './database.constants.js';

export const databaseProvider: Provider = {
  provide: DATABASE_CONNECTION,

  inject: [ConfigService],

  useFactory: (configService: ConfigService<Env, true>) => {
    const logger = new Logger('DatabaseProvider');

    const databaseUrl = configService.getOrThrow('DATABASE_URL', {
      infer: true,
    });

    const connection = createDatabase(databaseUrl);

    connection.pool.on('error', () => {
      logger.error('Unexpected PostgreSQL pool error');
    });

    return connection;
  },
};
