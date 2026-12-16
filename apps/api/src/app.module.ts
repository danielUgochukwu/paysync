import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { fileURLToPath } from 'node:url';

import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';

import { validateEnv } from './config/env.schema.js';
import { HealthModule } from './health/health.module.js';
import { BanksModule } from './banks/banks.module.js';
import { CurrenciesModule } from './currencies/currencies.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      cache: true,

      envFilePath: fileURLToPath(new URL('../../../.env', import.meta.url)),

      validate: validateEnv,
    }),

    HealthModule,
BanksModule,
CurrenciesModule,
  ],

  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
