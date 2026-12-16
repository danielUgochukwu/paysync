
import { Injectable } from '@nestjs/common';
import { banks } from '@paysync/db';
import { DatabaseService } from '../database/database.service.js';

@Injectable()
export class BanksRepository {
  constructor(
    private readonly databaseService: DatabaseService,
  ) {}

  async findAll() {
    return this.databaseService.db
      .select({
        id: banks.id,
        name: banks.name,
        code: banks.code,
        country: banks.country,
        logoUrl: banks.logoUrl,
        isActive: banks.isActive,
      })
      .from(banks)
      .orderBy(banks.name);
  }
}
