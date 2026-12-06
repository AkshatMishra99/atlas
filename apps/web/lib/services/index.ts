import {
  contactApplicationService,
  experienceApplicationService,
  isDatabaseConfigured,
  profileApplicationService,
  projectApplicationService,
  skillApplicationService,
  type ContactApplicationService,
  type ExperienceApplicationService,
  type ProfileApplicationService,
  type ProjectApplicationService,
  type SkillApplicationService,
} from '@atlas/database';

import {
  staticContactService,
  staticExperienceService,
  staticProfileService,
  staticProjectService,
  staticSkillService,
} from './static-content-services';

export interface PortfolioServices {
  readonly profile: ProfileApplicationService;
  readonly experience: ExperienceApplicationService;
  readonly project: ProjectApplicationService;
  readonly skill: SkillApplicationService;
  readonly contact: ContactApplicationService;
}

/** The bundled content in @atlas/content: the fallback when the database is unavailable. */
export const staticPortfolioServices: PortfolioServices = {
  profile: staticProfileService,
  experience: staticExperienceService,
  project: staticProjectService,
  skill: staticSkillService,
  contact: staticContactService,
};

/** The CMS database, managed through the admin app. */
export const databasePortfolioServices: PortfolioServices = {
  profile: profileApplicationService,
  experience: experienceApplicationService,
  project: projectApplicationService,
  skill: skillApplicationService,
  contact: contactApplicationService,
};

/** The database when DATABASE_URL is set; otherwise the bundled content. */
export const portfolioServices: PortfolioServices = isDatabaseConfigured()
  ? databasePortfolioServices
  : staticPortfolioServices;

export {
  staticContactService,
  staticExperienceService,
  staticProfileService,
  staticProjectService,
  staticSkillService,
} from './static-content-services';
