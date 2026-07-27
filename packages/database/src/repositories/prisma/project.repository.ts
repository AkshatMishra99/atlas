import type { PrismaClient } from '@prisma/client';

import type { Project } from '../../domain/entities';
import type { CreateProjectInput, UpdateProjectInput } from '../../dtos';
import {
  toDomainProject,
  toPrismaProjectCreate,
  toPrismaProjectUpdate,
} from '../../mappers';
import type { ProjectRepository } from '../interfaces';

export class PrismaProjectRepository implements ProjectRepository {
  constructor(private readonly db: PrismaClient) {}

  async getAll(): Promise<readonly Project[]> {
    const records = await this.db.project.findMany({
      orderBy: { displayOrder: 'asc' },
    });

    return records.map(toDomainProject);
  }

  async getById(id: string): Promise<Project | null> {
    const record = await this.db.project.findUnique({ where: { id } });
    return record ? toDomainProject(record) : null;
  }

  async getBySlug(slug: string): Promise<Project | null> {
    const record = await this.db.project.findUnique({ where: { slug } });
    return record ? toDomainProject(record) : null;
  }

  async create(data: CreateProjectInput & { readonly slug: string }): Promise<Project> {
    const record = await this.db.project.create({
      data: toPrismaProjectCreate(data),
    });

    return toDomainProject(record);
  }

  async update(id: string, data: UpdateProjectInput): Promise<Project> {
    const record = await this.db.project.update({
      where: { id },
      data: toPrismaProjectUpdate(data),
    });

    return toDomainProject(record);
  }

  async delete(id: string): Promise<void> {
    await this.db.project.delete({ where: { id } });
  }
}
