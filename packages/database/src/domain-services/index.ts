import type {
  Contact,
  Experience,
  Profile,
  Project,
  Skill,
} from '../domain/entities';
import type {
  CreateContactInput,
  CreateExperienceInput,
  CreateProfileInput,
  CreateProjectInput,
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

export class SkillDomainService {
  constructor(private readonly repository: SkillRepository) {}

  getAll(): Promise<readonly Skill[]> {
    return this.repository.getAll();
  }

  getById(id: string): Promise<Skill | null> {
    return this.repository.getById(id);
  }

  create(data: CreateSkillInput): Promise<Skill> {
    return this.repository.create(data);
  }

  update(id: string, data: UpdateSkillInput): Promise<Skill> {
    return this.repository.update(id, data);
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
