import {
  Controller,
  Get,
} from '@nestjs/common';

import { BanksService } from './banks.service.js';

@Controller('banks')
export class BanksController {
  constructor(
    private readonly banksService: BanksService,
  ) {}

  @Get()
  async findAll() {
    const data = await this.banksService.findAll();

    return {
      data,
      meta: {
        total: data.length,
      },
    };
  }
}
