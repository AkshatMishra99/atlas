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

export interface CrudRepository<
  TEntity,
  TCreateInput,
  TUpdateInput,
> {
  getAll(): Promise<readonly TEntity[]>;
  getById(id: string): Promise<TEntity | null>;
  create(data: TCreateInput): Promise<TEntity>;
  update(id: string, data: TUpdateInput): Promise<TEntity>;
  delete(id: string): Promise<void>;
}

export interface ProfileRepository
  extends CrudRepository<Profile, CreateProfileInput, UpdateProfileInput> {}

export interface ExperienceRepository
  extends CrudRepository<
    Experience,
    CreateExperienceInput,
    UpdateExperienceInput
  > {}

export interface ProjectRepository
  extends Omit<
    CrudRepository<Project, CreateProjectInput, UpdateProjectInput>,
    'create'
  > {
  create(data: CreateProjectInput & { readonly slug: string }): Promise<Project>;
  getBySlug(slug: string): Promise<Project | null>;
}

export interface SkillRepository
  extends Omit<
    CrudRepository<Skill, CreateSkillInput, UpdateSkillInput>,
    'create'
  > {
  create(data: CreateSkillInput & { readonly slug: string }): Promise<Skill>;
  getBySlug(slug: string): Promise<Skill | null>;
}

export interface ContactRepository
  extends CrudRepository<Contact, CreateContactInput, UpdateContactInput> {}
