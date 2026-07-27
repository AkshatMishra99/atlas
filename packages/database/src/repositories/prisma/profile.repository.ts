import type { PrismaClient } from '@prisma/client';

import type { Profile } from '../../domain/entities';
import type { CreateProfileInput, UpdateProfileInput } from '../../dtos';
import {
  toDomainProfile,
  toPrismaProfileCreate,
  toPrismaProfileUpdate,
} from '../../mappers';
import type { ProfileRepository } from '../interfaces';

export class PrismaProfileRepository implements ProfileRepository {
  constructor(private readonly db: PrismaClient) {}

  async getAll(): Promise<readonly Profile[]> {
    const records = await this.db.profile.findMany({
      orderBy: { createdAt: 'asc' },
    });

    return records.map(toDomainProfile);
  }

  async getById(id: string): Promise<Profile | null> {
    const record = await this.db.profile.findUnique({ where: { id } });
    return record ? toDomainProfile(record) : null;
  }

  async create(data: CreateProfileInput): Promise<Profile> {
    const record = await this.db.profile.create({
      data: toPrismaProfileCreate(data),
    });

    return toDomainProfile(record);
  }

  async update(id: string, data: UpdateProfileInput): Promise<Profile> {
    const record = await this.db.profile.update({
      where: { id },
      data: toPrismaProfileUpdate(data),
    });

    return toDomainProfile(record);
  }

  async delete(id: string): Promise<void> {
    await this.db.profile.delete({ where: { id } });
  }
}
