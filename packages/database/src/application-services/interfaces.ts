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
import type { CrudRepository } from '../repositories/interfaces';

export interface ProfileApplicationService
  extends CrudRepository<
    Profile,
    CreateProfileInput,
    UpdateProfileInput
  > {}

export interface ExperienceApplicationService
  extends CrudRepository<
    Experience,
    CreateExperienceInput,
    UpdateExperienceInput
  > {}

export interface ProjectApplicationService
  extends CrudRepository<
    Project,
    CreateProjectInput,
    UpdateProjectInput
  > {
  getBySlug(slug: string): Promise<Project | null>;
}

export interface SkillApplicationService
  extends CrudRepository<Skill, CreateSkillInput, UpdateSkillInput> {
  getBySlug(slug: string): Promise<Skill | null>;
  reorder(id: string, displayOrder: number): Promise<Skill>;
}

export interface ContactApplicationService
  extends CrudRepository<
    Contact,
    CreateContactInput,
    UpdateContactInput
  > {}

export interface SettingApplicationService {
  getAll(): Promise<readonly Setting[]>;
  getByKey(key: string): Promise<Setting | null>;
  upsertMany(inputs: readonly CreateSettingInput[]): Promise<readonly Setting[]>;
}

/** @deprecated Use ProfileApplicationService */
export type ProfileService = ProfileApplicationService;

/** @deprecated Use ExperienceApplicationService */
export type ExperienceService = ExperienceApplicationService;

/** @deprecated Use ProjectApplicationService */
export type ProjectService = ProjectApplicationService;

/** @deprecated Use SkillApplicationService */
export type SkillService = SkillApplicationService;

/** @deprecated Use ContactApplicationService */
export type ContactService = ContactApplicationService;
