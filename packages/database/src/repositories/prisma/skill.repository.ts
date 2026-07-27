import type { PrismaClient } from '@prisma/client';

import type { Skill } from '../../domain/entities';
import type { CreateSkillInput, UpdateSkillInput } from '../../dtos';
import {
  toDomainSkill,
  toPrismaSkillCreate,
  toPrismaSkillUpdate,
} from '../../mappers';
import type { SkillRepository } from '../interfaces';

export class PrismaSkillRepository implements SkillRepository {
  constructor(private readonly db: PrismaClient) {}

  async getAll(): Promise<readonly Skill[]> {
    const records = await this.db.skill.findMany({
      orderBy: { displayOrder: 'asc' },
    });

    return records.map(toDomainSkill);
  }

  async getById(id: string): Promise<Skill | null> {
    const record = await this.db.skill.findUnique({ where: { id } });
    return record ? toDomainSkill(record) : null;
  }

  async create(data: CreateSkillInput): Promise<Skill> {
    const record = await this.db.skill.create({
      data: toPrismaSkillCreate(data),
    });

    return toDomainSkill(record);
  }

  async update(id: string, data: UpdateSkillInput): Promise<Skill> {
    const record = await this.db.skill.update({
      where: { id },
      data: toPrismaSkillUpdate(data),
    });

    return toDomainSkill(record);
  }

  async delete(id: string): Promise<void> {
    await this.db.skill.delete({ where: { id } });
  }
}
