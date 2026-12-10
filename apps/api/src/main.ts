import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';

import {
  FastifyAdapter,
  NestFastifyApplication,
} from '@nestjs/platform-fastify';

import { AppModule } from './app.module.js';
import type { Env } from './config/env.schema.js';

async function bootstrap() {
  const logger = new Logger('Bootstrap');

  const app = await NestFactory.create<NestFastifyApplication>(
    AppModule,
    new FastifyAdapter(),
  );

  const configService = app.get<ConfigService<Env, true>>(ConfigService);

  const port = configService.getOrThrow('API_PORT', { infer: true });

  app.setGlobalPrefix('api/v1');

  app.enableShutdownHooks();

  await app.listen(port, '127.0.0.1');

  logger.log(`PaySync API running at http://127.0.0.1:${port}/api/v1`);
}

void bootstrap();
