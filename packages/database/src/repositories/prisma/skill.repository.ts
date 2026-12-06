import { Prisma, type PrismaClient } from '@prisma/client';

import type { Skill } from '../../domain/entities';
import type { CreateSkillInput, UpdateSkillInput } from '../../dtos';
import {
  toDomainSkill,
  toPrismaSkillCreate,
  toPrismaSkillUpdate,
} from '../../mappers';
import type { SkillRepository } from '../interfaces';

function isUniqueConstraintError(error: unknown): boolean {
  return (
    error instanceof Prisma.PrismaClientKnownRequestError &&
    error.code === 'P2002'
  );
}

/**
 * Translates a unique-constraint violation (concurrent duplicate slug) into a
 * serializable CONFLICT error so Prisma error details never reach callers.
 */
function rethrowPersistenceError(error: unknown): never {
  if (isUniqueConstraintError(error)) {
    throw Object.assign(new Error('A skill with this slug already exists.'), {
      code: 'CONFLICT' as const,
    });
  }

  throw error;
}

export class PrismaSkillRepository implements SkillRepository {
  constructor(private readonly db: PrismaClient) {}

  async getAll(): Promise<readonly Skill[]> {
    const records = await this.db.skill.findMany({
      orderBy: [{ displayOrder: 'asc' }, { createdAt: 'desc' }],
    });

    return records.map(toDomainSkill);
  }

  async getById(id: string): Promise<Skill | null> {
    const record = await this.db.skill.findUnique({ where: { id } });
    return record ? toDomainSkill(record) : null;
  }

  async getBySlug(slug: string): Promise<Skill | null> {
    const record = await this.db.skill.findUnique({ where: { slug } });
    return record ? toDomainSkill(record) : null;
  }

  async create(
    data: CreateSkillInput & { readonly slug: string },
  ): Promise<Skill> {
    const record = await this.db.skill
      .create({ data: toPrismaSkillCreate(data) })
      .catch(rethrowPersistenceError);

    return toDomainSkill(record);
  }

  async update(id: string, data: UpdateSkillInput): Promise<Skill> {
    const record = await this.db.skill
      .update({ where: { id }, data: toPrismaSkillUpdate(data) })
      .catch(rethrowPersistenceError);

    return toDomainSkill(record);
  }

  async delete(id: string): Promise<void> {
    await this.db.skill.delete({ where: { id } });
  }
}
