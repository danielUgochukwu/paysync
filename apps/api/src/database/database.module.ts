import { Module } from '@nestjs/common';

import { databaseProvider } from './database.provider.js';
import { DatabaseService } from './database.service.js';

@Module({
  providers: [databaseProvider, DatabaseService],

  exports: [DatabaseService],
})
export class DatabaseModule {}
