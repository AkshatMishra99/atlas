import type { PrismaClient } from '@prisma/client';

import type { Setting } from '../../domain/entities';
import type { CreateSettingInput } from '../../dtos';
import {
  toDomainSetting,
  toPrismaSettingCreate,
  toPrismaSettingUpdate,
} from '../../mappers';
import type { SettingRepository } from '../interfaces';

export class PrismaSettingRepository implements SettingRepository {
  constructor(private readonly db: PrismaClient) {}

  async getAll(): Promise<readonly Setting[]> {
    const records = await this.db.setting.findMany({ orderBy: { key: 'asc' } });
    return records.map(toDomainSetting);
  }

  async getByKey(key: string): Promise<Setting | null> {
    const record = await this.db.setting.findUnique({ where: { key } });
    return record ? toDomainSetting(record) : null;
  }

  async upsertMany(inputs: readonly CreateSettingInput[]): Promise<readonly Setting[]> {
    const records = await this.db.$transaction(
      inputs.map((input) => {
        const { key, ...rest } = input;
        return this.db.setting.upsert({
          where: { key },
          create: toPrismaSettingCreate(input),
          update: toPrismaSettingUpdate(rest),
        });
      }),
    );

    return records.map(toDomainSetting);
  }
}
