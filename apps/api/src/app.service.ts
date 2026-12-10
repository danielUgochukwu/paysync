import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHealth() {
    return {
      status: 'ok',
      service: 'paysync-api',
      version: '1.0.0',
      environment: 'sandbox',
      timestamp: new Date().toISOString(),
    };
  }
}
