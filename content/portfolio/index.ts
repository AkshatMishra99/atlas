import { contact } from './contact';
import { experience } from './experience';
import { navigation } from './navigation';
import { profile } from './profile';
import { projects } from './projects';
import { skills } from './skills';
import type { PortfolioContent } from './types';

export type {
  ContactInfo,
  ExperienceEntry,
  NavItem,
  PortfolioContent,
  PortfolioProfile,
  ProjectEntry,
  ProjectLink,
  ProjectStatus,
  SkillCategory,
  SocialLink,
} from './types';

export { contact, experience, navigation, profile, projects, skills };

export const portfolioContent: PortfolioContent = {
  profile,
  experience,
  projects,
  skills,
  contact,
  navigation,
};
