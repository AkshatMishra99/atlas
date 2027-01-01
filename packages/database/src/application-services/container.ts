import { prisma } from '../client';
import {
  ContactDomainService,
  ExperienceDomainService,
  ProfileDomainService,
  ProjectDomainService,
  SettingDomainService,
  SkillDomainService,
} from '../domain-services';
import { PrismaContactRepository } from '../repositories/prisma/contact.repository';
import { PrismaExperienceRepository } from '../repositories/prisma/experience.repository';
import { PrismaProfileRepository } from '../repositories/prisma/profile.repository';
import { PrismaProjectRepository } from '../repositories/prisma/project.repository';
import { PrismaSettingRepository } from '../repositories/prisma/setting.repository';
import { PrismaSkillRepository } from '../repositories/prisma/skill.repository';
import {
  ContactApplicationServiceImpl,
  ExperienceApplicationServiceImpl,
  ProfileApplicationServiceImpl,
  ProjectApplicationServiceImpl,
  SettingApplicationServiceImpl,
  SkillApplicationServiceImpl,
} from './implementations';

const profileRepository = new PrismaProfileRepository(prisma);
const experienceRepository = new PrismaExperienceRepository(prisma);
const projectRepository = new PrismaProjectRepository(prisma);
const skillRepository = new PrismaSkillRepository(prisma);
const contactRepository = new PrismaContactRepository(prisma);
const settingRepository = new PrismaSettingRepository(prisma);

const profileDomainService = new ProfileDomainService(profileRepository);
const experienceDomainService = new ExperienceDomainService(experienceRepository);
const projectDomainService = new ProjectDomainService(projectRepository);
const skillDomainService = new SkillDomainService(skillRepository);
const contactDomainService = new ContactDomainService(contactRepository);
const settingDomainService = new SettingDomainService(settingRepository);

export const profileApplicationService = new ProfileApplicationServiceImpl(
  profileDomainService,
);
export const experienceApplicationService = new ExperienceApplicationServiceImpl(
  experienceDomainService,
);
export const projectApplicationService = new ProjectApplicationServiceImpl(
  projectDomainService,
);
export const skillApplicationService = new SkillApplicationServiceImpl(
  skillDomainService,
);
export const contactApplicationService = new ContactApplicationServiceImpl(
  contactDomainService,
);

export const settingApplicationService = new SettingApplicationServiceImpl(
  settingDomainService,
);

/** @deprecated Use profileApplicationService */
export const prismaProfileService = profileApplicationService;

/** @deprecated Use experienceApplicationService */
export const prismaExperienceService = experienceApplicationService;

/** @deprecated Use projectApplicationService */
export const prismaProjectService = projectApplicationService;

/** @deprecated Use skillApplicationService */
export const prismaSkillService = skillApplicationService;

/** @deprecated Use contactApplicationService */
export const prismaContactService = contactApplicationService;

export {
  contactRepository,
  experienceRepository,
  profileRepository,
  projectRepository,
  skillRepository,
};

export {
  contactDomainService,
  experienceDomainService,
  profileDomainService,
  projectDomainService,
  skillDomainService,
};
