import type {
  Contact,
  Experience,
  Profile,
  Project,
  Setting,
  Skill,
} from '../domain/entities';
import { SkillEntity } from '../domain/skill';
import type {
  CreateContactInput,
  CreateExperienceInput,
  CreateProfileInput,
  CreateProjectInput,
  CreateSettingInput,
  CreateSkillInput,
  UpdateContactInput,
  UpdateExperienceInput,
  UpdateProfileInput,
  UpdateProjectInput,
  UpdateSkillInput,
} from '../dtos';
import type {
  ContactRepository,
  ExperienceRepository,
  ProfileRepository,
  ProjectRepository,
  SettingRepository,
  SkillRepository,
} from '../repositories/interfaces';

export class ProfileDomainService {
  constructor(private readonly repository: ProfileRepository) {}

  getAll(): Promise<readonly Profile[]> {
    return this.repository.getAll();
  }

  getById(id: string): Promise<Profile | null> {
    return this.repository.getById(id);
  }

  create(data: CreateProfileInput): Promise<Profile> {
    return this.repository.create(data);
  }

  update(id: string, data: UpdateProfileInput): Promise<Profile> {
    return this.repository.update(id, data);
  }

  delete(id: string): Promise<void> {
    return this.repository.delete(id);
  }
}

export class ExperienceDomainService {
  constructor(private readonly repository: ExperienceRepository) {}

  getAll(): Promise<readonly Experience[]> {
    return this.repository.getAll();
  }

  getById(id: string): Promise<Experience | null> {
    return this.repository.getById(id);
  }

  create(data: CreateExperienceInput): Promise<Experience> {
    return this.repository.create(data);
  }

  update(id: string, data: UpdateExperienceInput): Promise<Experience> {
    return this.repository.update(id, data);
  }

  delete(id: string): Promise<void> {
    return this.repository.delete(id);
  }
}

export class ProjectDomainService {
  constructor(private readonly repository: ProjectRepository) {}

  getAll(): Promise<readonly Project[]> {
    return this.repository.getAll();
  }

  getById(id: string): Promise<Project | null> {
    return this.repository.getById(id);
  }

  getBySlug(slug: string): Promise<Project | null> {
    return this.repository.getBySlug(slug);
  }

  create(data: CreateProjectInput & { readonly slug: string }): Promise<Project> {
    return this.repository.create(data);
  }

  update(id: string, data: UpdateProjectInput): Promise<Project> {
    return this.repository.update(id, data);
  }

  delete(id: string): Promise<void> {
    return this.repository.delete(id);
  }
}

function createSkillNotFoundError(): Error & { readonly code: 'NOT_FOUND' } {
  const error = new Error('Skill not found.') as Error & { code: 'NOT_FOUND' };
  error.code = 'NOT_FOUND';
  return error;
}

export class SkillDomainService {
  constructor(private readonly repository: SkillRepository) {}

  getAll(): Promise<readonly Skill[]> {
    return this.repository.getAll();
  }

  getById(id: string): Promise<Skill | null> {
    return this.repository.getById(id);
  }

  getBySlug(slug: string): Promise<Skill | null> {
    return this.repository.getBySlug(slug);
  }

  create(data: CreateSkillInput & { readonly slug: string }): Promise<Skill> {
    const skill = SkillEntity.create({
      name: data.name,
      slug: data.slug,
      category: data.category,
      description: data.description ?? null,
      level: data.level,
      featured: data.featured ?? false,
      featuredOrder: data.featuredOrder ?? null,
      published: data.published ?? true,
      displayOrder: data.displayOrder ?? 0,
    });

    return this.repository.create(skill.toWriteModel());
  }

  async update(id: string, data: UpdateSkillInput): Promise<Skill> {
    const existing = await this.repository.getById(id);

    if (!existing) {
      throw createSkillNotFoundError();
    }

    const next = SkillEntity.restore(existing).update(data);
    return this.repository.update(id, next.toWriteModel());
  }

  async reorder(id: string, displayOrder: number): Promise<Skill> {
    const existing = await this.repository.getById(id);

    if (!existing) {
      throw createSkillNotFoundError();
    }

    const next = SkillEntity.restore(existing).updateDisplayOrder(displayOrder);
    return this.repository.update(id, {
      displayOrder: next.toWriteModel().displayOrder,
    });
  }

  async publish(id: string): Promise<Skill> {
    const existing = await this.repository.getById(id);

    if (!existing) {
      throw createSkillNotFoundError();
    }

    const next = SkillEntity.restore(existing).publish();
    return this.repository.update(id, next.toWriteModel());
  }

  async unpublish(id: string): Promise<Skill> {
    const existing = await this.repository.getById(id);

    if (!existing) {
      throw createSkillNotFoundError();
    }

    const next = SkillEntity.restore(existing).unpublish();
    return this.repository.update(id, next.toWriteModel());
  }

  async updateFeaturedState(
    id: string,
    featured: boolean,
    featuredOrder: number | null,
  ): Promise<Skill> {
    const existing = await this.repository.getById(id);

    if (!existing) {
      throw createSkillNotFoundError();
    }

    const next = SkillEntity.restore(existing).updateFeaturedState(
      featured,
      featuredOrder,
    );
    return this.repository.update(id, next.toWriteModel());
  }

  delete(id: string): Promise<void> {
    return this.repository.delete(id);
  }
}

export class ContactDomainService {
  constructor(private readonly repository: ContactRepository) {}

  getAll(): Promise<readonly Contact[]> {
    return this.repository.getAll();
  }

  getById(id: string): Promise<Contact | null> {
    return this.repository.getById(id);
  }

  create(data: CreateContactInput): Promise<Contact> {
    return this.repository.create(data);
  }

  update(id: string, data: UpdateContactInput): Promise<Contact> {
    return this.repository.update(id, data);
  }

  delete(id: string): Promise<void> {
    return this.repository.delete(id);
  }
}

export class SettingDomainService {
  constructor(private readonly repository: SettingRepository) {}

  getAll(): Promise<readonly Setting[]> {
    return this.repository.getAll();
  }

  getByKey(key: string): Promise<Setting | null> {
    return this.repository.getByKey(key);
  }

  upsertMany(inputs: readonly CreateSettingInput[]): Promise<readonly Setting[]> {
    return this.repository.upsertMany(inputs);
  }
}
