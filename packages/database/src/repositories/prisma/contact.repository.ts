import type { PrismaClient } from '@prisma/client';

import type { Contact } from '../../domain/entities';
import type { CreateContactInput, UpdateContactInput } from '../../dtos';
import {
  toDomainContact,
  toPrismaContactCreate,
  toPrismaContactUpdate,
} from '../../mappers';
import type { ContactRepository } from '../interfaces';

export class PrismaContactRepository implements ContactRepository {
  constructor(private readonly db: PrismaClient) {}

  async getAll(): Promise<readonly Contact[]> {
    const records = await this.db.contact.findMany({
      orderBy: { createdAt: 'asc' },
    });

    return records.map(toDomainContact);
  }

  async getById(id: string): Promise<Contact | null> {
    const record = await this.db.contact.findUnique({ where: { id } });
    return record ? toDomainContact(record) : null;
  }

  async create(data: CreateContactInput): Promise<Contact> {
    const record = await this.db.contact.create({
      data: toPrismaContactCreate(data),
    });

    return toDomainContact(record);
  }

  async update(id: string, data: UpdateContactInput): Promise<Contact> {
    const record = await this.db.contact.update({
      where: { id },
      data: toPrismaContactUpdate(data),
    });

    return toDomainContact(record);
  }

  async delete(id: string): Promise<void> {
    await this.db.contact.delete({ where: { id } });
  }
}
