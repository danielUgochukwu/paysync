import { Injectable } from '@nestjs/common';

import { BanksRepository } from './banks.repository.js';

@Injectable()
export class BanksService {
  constructor(
    private readonly banksRepository: BanksRepository,
  ) {}

  async findAll() {
    return this.banksRepository.findAll();
  }
}
