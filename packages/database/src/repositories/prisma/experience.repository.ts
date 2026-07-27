import type { PrismaClient } from '@prisma/client';

import type { Experience } from '../../domain/entities';
import type { CreateExperienceInput, UpdateExperienceInput } from '../../dtos';
import {
  toDomainExperience,
  toPrismaExperienceCreate,
  toPrismaExperienceUpdate,
} from '../../mappers';
import type { ExperienceRepository } from '../interfaces';

export class PrismaExperienceRepository implements ExperienceRepository {
  constructor(private readonly db: PrismaClient) {}

  async getAll(): Promise<readonly Experience[]> {
    const records = await this.db.experience.findMany({
      orderBy: { displayOrder: 'asc' },
    });

    return records.map(toDomainExperience);
  }

  async getById(id: string): Promise<Experience | null> {
    const record = await this.db.experience.findUnique({ where: { id } });
    return record ? toDomainExperience(record) : null;
  }

  async create(data: CreateExperienceInput): Promise<Experience> {
    const record = await this.db.experience.create({
      data: toPrismaExperienceCreate(data),
    });

    return toDomainExperience(record);
  }

  async update(id: string, data: UpdateExperienceInput): Promise<Experience> {
    const record = await this.db.experience.update({
      where: { id },
      data: toPrismaExperienceUpdate(data),
    });

    return toDomainExperience(record);
  }

  async delete(id: string): Promise<void> {
    await this.db.experience.delete({ where: { id } });
  }
}
