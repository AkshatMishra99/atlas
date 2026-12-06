export {
  getAuthConfig,
  getDatabaseConfig,
  isDatabaseConfigured,
  type AuthConfig,
  type DatabaseConfig,
} from './config';
export type {
  Contact,
  EmploymentType,
  Experience,
  Profile,
  Project,
  ProjectStatus,
  Setting,
  SettingValueType,
  Skill,
  SkillCategory,
  SkillLevel,
  User,
} from './domain';
export { SKILL_CATEGORIES, SKILL_LEVELS, SkillDomainError, SkillEntity } from './domain';
export type { SkillWriteModel } from './domain';
export type {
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
  UpdateSettingInput,
  UpdateSkillInput,
} from './dtos';
export type {
  AuthApplicationService,
} from './application-services/auth.service';
export {
  AuthApplicationServiceImpl,
  authApplicationService,
} from './application-services/auth.service';
export type {
  ContactApplicationService,
  ContactService,
  ExperienceApplicationService,
  ExperienceService,
  ProfileApplicationService,
  ProfileService,
  ProjectApplicationService,
  ProjectService,
  SkillApplicationService,
  SkillService,
} from './application-services/interfaces';
export {
  contactApplicationService,
  experienceApplicationService,
  profileApplicationService,
  projectApplicationService,
  skillApplicationService,
} from './application-services/container';
export type {
  ContactRepository,
  CrudRepository,
  ExperienceRepository,
  ProfileRepository,
  ProjectRepository,
  SkillRepository,
} from './repositories/interfaces';
export {
  ContactDomainService,
  ExperienceDomainService,
  ProfileDomainService,
  ProjectDomainService,
  SkillDomainService,
} from './domain-services';
export {
  ContactApplicationServiceImpl,
  ExperienceApplicationServiceImpl,
  ProfileApplicationServiceImpl,
  ProjectApplicationServiceImpl,
  SkillApplicationServiceImpl,
} from './application-services/implementations';
export {
  PrismaContactRepository,
  PrismaExperienceRepository,
  PrismaProfileRepository,
  PrismaProjectRepository,
  PrismaSkillRepository,
} from './repositories/prisma';
