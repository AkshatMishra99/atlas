import type {
  Contact,
  Experience,
  Profile,
  Project,
  Setting,
  Skill,
} from '../domain/entities';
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
  ContactDomainService,
  ExperienceDomainService,
  ProfileDomainService,
  ProjectDomainService,
  SettingDomainService,
  SkillDomainService,
} from '../domain-services';
import type {
  ContactApplicationService,
  ExperienceApplicationService,
  ProfileApplicationService,
  ProjectApplicationService,
  SettingApplicationService,
  SkillApplicationService,
} from './interfaces';
import { resolveUniqueSlug, slugify } from './utils';

export class ProfileApplicationServiceImpl implements ProfileApplicationService {
  constructor(private readonly domainService: ProfileDomainService) {}

  getAll(): Promise<readonly Profile[]> {
    return this.domainService.getAll();
  }

  getById(id: string): Promise<Profile | null> {
    return this.domainService.getById(id);
  }

  create(data: CreateProfileInput): Promise<Profile> {
    return this.domainService.create(data);
  }

  update(id: string, data: UpdateProfileInput): Promise<Profile> {
    return this.domainService.update(id, data);
  }

  delete(id: string): Promise<void> {
    return this.domainService.delete(id);
  }
}

export class ExperienceApplicationServiceImpl
  implements ExperienceApplicationService
{
  constructor(private readonly domainService: ExperienceDomainService) {}

  getAll(): Promise<readonly Experience[]> {
    return this.domainService.getAll();
  }

  getById(id: string): Promise<Experience | null> {
    return this.domainService.getById(id);
  }

  create(data: CreateExperienceInput): Promise<Experience> {
    return this.domainService.create(data);
  }

  update(id: string, data: UpdateExperienceInput): Promise<Experience> {
    return this.domainService.update(id, data);
  }

  delete(id: string): Promise<void> {
    return this.domainService.delete(id);
  }
}

export class ProjectApplicationServiceImpl implements ProjectApplicationService {
  constructor(private readonly domainService: ProjectDomainService) {}

  getAll(): Promise<readonly Project[]> {
    return this.domainService.getAll();
  }

  getById(id: string): Promise<Project | null> {
    return this.domainService.getById(id);
  }

  getBySlug(slug: string): Promise<Project | null> {
    return this.domainService.getBySlug(slug);
  }

  async create(data: CreateProjectInput): Promise<Project> {
    const baseSlug = slugify(data.slug ?? data.title);
    const slug = await resolveUniqueSlug(baseSlug, async (candidate) => {
      const existing = await this.domainService.getBySlug(candidate);
      return existing === null;
    });

    return this.domainService.create({ ...data, slug });
  }

  async update(id: string, data: UpdateProjectInput): Promise<Project> {
    if (data.slug === undefined) {
      return this.domainService.update(id, data);
    }

    const slug = await resolveUniqueSlug(slugify(data.slug), async (candidate) => {
      const existing = await this.domainService.getBySlug(candidate);
      return existing === null || existing.id === id;
    });

    return this.domainService.update(id, { ...data, slug });
  }

  delete(id: string): Promise<void> {
    return this.domainService.delete(id);
  }
}

export class SkillApplicationServiceImpl implements SkillApplicationService {
  constructor(private readonly domainService: SkillDomainService) {}

  getAll(): Promise<readonly Skill[]> {
    return this.domainService.getAll();
  }

  getById(id: string): Promise<Skill | null> {
    return this.domainService.getById(id);
  }

  getBySlug(slug: string): Promise<Skill | null> {
    return this.domainService.getBySlug(slug);
  }

  async create(data: CreateSkillInput): Promise<Skill> {
    const baseSlug = slugify(data.slug ?? data.name);
    const slug = await resolveUniqueSlug(baseSlug, async (candidate) => {
      const existing = await this.domainService.getBySlug(candidate);
      return existing === null;
    });

    return this.domainService.create({ ...data, slug });
  }

  async update(id: string, data: UpdateSkillInput): Promise<Skill> {
    if (data.slug === undefined) {
      return this.domainService.update(id, data);
    }

    const slug = await resolveUniqueSlug(slugify(data.slug), async (candidate) => {
      const existing = await this.domainService.getBySlug(candidate);
      return existing === null || existing.id === id;
    });

    return this.domainService.update(id, { ...data, slug });
  }

  reorder(id: string, displayOrder: number): Promise<Skill> {
    return this.domainService.reorder(id, displayOrder);
  }

  delete(id: string): Promise<void> {
    return this.domainService.delete(id);
  }
}

export class ContactApplicationServiceImpl implements ContactApplicationService {
  constructor(private readonly domainService: ContactDomainService) {}

  getAll(): Promise<readonly Contact[]> {
    return this.domainService.getAll();
  }

  getById(id: string): Promise<Contact | null> {
    return this.domainService.getById(id);
  }

  create(data: CreateContactInput): Promise<Contact> {
    return this.domainService.create(data);
  }

  update(id: string, data: UpdateContactInput): Promise<Contact> {
    return this.domainService.update(id, data);
  }

  delete(id: string): Promise<void> {
    return this.domainService.delete(id);
  }
}

export class SettingApplicationServiceImpl implements SettingApplicationService {
  constructor(private readonly domainService: SettingDomainService) {}

  getAll(): Promise<readonly Setting[]> {
    return this.domainService.getAll();
  }

  getByKey(key: string): Promise<Setting | null> {
    return this.domainService.getByKey(key);
  }

  upsertMany(inputs: readonly CreateSettingInput[]): Promise<readonly Setting[]> {
    return this.domainService.upsertMany(inputs);
  }
}
