import {
  contactApplicationService,
  experienceApplicationService,
  isDatabaseConfigured,
  profileApplicationService,
  projectApplicationService,
  settingApplicationService,
  skillApplicationService,
  type ContactApplicationService,
  type ExperienceApplicationService,
  type ProfileApplicationService,
  type ProjectApplicationService,
  type Setting,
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
  readonly settings: { getAll(): Promise<readonly Setting[]> };
}

/** The bundled content in @atlas/content: the fallback when the database is unavailable. */
export const staticPortfolioServices: PortfolioServices = {
  profile: staticProfileService,
  experience: staticExperienceService,
  project: staticProjectService,
  skill: staticSkillService,
  contact: staticContactService,
  // No stored settings: the site uses the defaults.
  settings: { getAll: async () => [] },
};

/** The CMS database, managed through the admin app. */
export const databasePortfolioServices: PortfolioServices = {
  profile: profileApplicationService,
  experience: experienceApplicationService,
  project: projectApplicationService,
  skill: skillApplicationService,
  contact: contactApplicationService,
  settings: settingApplicationService,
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
