import type {
  ContactApplicationService,
  ExperienceApplicationService,
  ProfileApplicationService,
  ProjectApplicationService,
  SkillApplicationService,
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

export const portfolioServices: PortfolioServices = {
  profile: staticProfileService,
  experience: staticExperienceService,
  project: staticProjectService,
  skill: staticSkillService,
  contact: staticContactService,
};

export {
  staticContactService,
  staticExperienceService,
  staticProfileService,
  staticProjectService,
  staticSkillService,
} from './static-content-services';
