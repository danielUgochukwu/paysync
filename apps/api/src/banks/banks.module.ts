import { Module } from '@nestjs/common';

import { DatabaseModule } from '../database/database.module.js';

import { BanksController } from './banks.controller.js';
import { BanksService } from './banks.service.js';
import { BanksRepository } from './banks.repository.js';

@Module({
  imports: [DatabaseModule],

  controllers: [BanksController],

  providers: [
    BanksService,
    BanksRepository,
  ],

  exports: [BanksService],
})
export class BanksModule {}
