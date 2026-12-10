import {
  Inject,
  Injectable,
  Logger,
  type OnApplicationShutdown,
} from '@nestjs/common';

import type { Database, DatabaseConnection } from '@paysync/db';

import { DATABASE_CONNECTION } from './database.constants.js';

@Injectable()
export class DatabaseService implements OnApplicationShutdown {
  private readonly logger = new Logger(DatabaseService.name);

  constructor(
    @Inject(DATABASE_CONNECTION)
    private readonly connection: DatabaseConnection,
  ) {}

  get db(): Database {
    return this.connection.db;
  }

  async ping(): Promise<boolean> {
    try {
      await this.connection.pool.query('SELECT 1');

      return true;
    } catch {
      return false;
    }
  }

  async onApplicationShutdown(): Promise<void> {
    await this.connection.pool.end();

    this.logger.log('PostgreSQL connection pool closed');
  }
}
