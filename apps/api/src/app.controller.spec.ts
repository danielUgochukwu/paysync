import { beforeEach, describe, expect, it } from 'vitest';
import { Test } from '@nestjs/testing';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';

describe('AppController', () => {
  let controller: AppController;

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      controllers: [AppController],
      providers: [AppService],
    }).compile();

    controller = module.get(AppController);
  });

  it('should return the PaySync API health status', () => {
    expect(controller.getHealth()).toMatchObject({
      status: 'ok',
      service: 'paysync-api',
      environment: 'sandbox',
    });
  });

  it('should return a valid timestamp', () => {
    const response = controller.getHealth();

    expect(Number.isNaN(Date.parse(response.timestamp))).toBe(false);
  });
});
