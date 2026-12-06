'use server';

import {
  projectApplicationService,
  type CreateProjectInput,
  type Project,
  type UpdateProjectInput,
} from '@atlas/database';

import type { ProjectRecord } from '../../types/project';
import {
  createProjectSchema,
  deleteProjectSchema,
  getProjectSchema,
  getProjectsSchema,
  updateProjectSchema,
  type CreateProjectFormInput,
  type UpdateProjectFormInput,
} from '../validation/project';
import { createAction, createMutationAction } from './create-action';

function toProjectRecord(project: Project): ProjectRecord {
  return {
    id: project.id,
    title: project.title,
    slug: project.slug,
    description: project.description,
    problem: project.problem,
    solution: project.solution,
    businessImpact: project.businessImpact,
    architecture: project.architecture,
    role: project.role,
    teamSize: project.teamSize,
    duration: project.duration,
    repositoryUrl: project.repositoryUrl,
    demoUrl: project.demoUrl,
    thumbnail: project.thumbnail,
    gallery: [...project.gallery],
    techStack: [...project.techStack],
    highlights: [...project.highlights],
    status: project.status,
    featured: project.featured,
    featuredOrder: project.featuredOrder,
    published: project.published,
    displayOrder: project.displayOrder,
    createdAt: project.createdAt.toISOString(),
    updatedAt: project.updatedAt.toISOString(),
  };
}

function toProjectWriteInput(
  input: CreateProjectFormInput | UpdateProjectFormInput,
): CreateProjectInput {
  return {
    title: input.title,
    slug: input.slug,
    description: input.description,
    problem: input.problem,
    solution: input.solution,
    businessImpact: input.businessImpact,
    architecture: input.architecture,
    role: input.role,
    teamSize: input.teamSize,
    duration: input.duration,
    repositoryUrl: input.repositoryUrl,
    demoUrl: input.demoUrl,
    thumbnail: input.thumbnail,
    techStack: input.techStack,
    highlights: input.highlights,
    status: input.status,
    featured: input.featured,
    featuredOrder: input.featuredOrder,
    published: input.published,
    displayOrder: input.displayOrder,
  };
}

function createCodedError(
  code: 'NOT_FOUND' | 'INTERNAL',
  message: string,
): Error & { readonly code: 'NOT_FOUND' | 'INTERNAL' } {
  const error = new Error(message) as Error & {
    code: 'NOT_FOUND' | 'INTERNAL';
  };
  error.code = code;
  return error;
}

/**
 * Loads all Project records in deterministic display order.
 */
export const getProjects = createAction(
  getProjectsSchema,
  async (): Promise<readonly ProjectRecord[]> => {
    const projects = await projectApplicationService.getAll();
    return projects.map(toProjectRecord);
  },
);

/**
 * Loads a single Project record by id.
 */
export const getProject = createAction(
  getProjectSchema,
  async (input): Promise<ProjectRecord> => {
    const project = await projectApplicationService.getById(input.id);

    if (!project) {
      throw createCodedError('NOT_FOUND', 'Project not found.');
    }

    return toProjectRecord(project);
  },
);

/**
 * Creates a new Project record.
 */
export const createProject = createMutationAction(
  createProjectSchema,
  async (input): Promise<ProjectRecord> => {
    const created = await projectApplicationService.create(
      toProjectWriteInput(input),
    );

    return toProjectRecord(created);
  },
);

/**
 * Updates an existing Project record.
 */
export const updateProject = createMutationAction(
  updateProjectSchema,
  async (input): Promise<ProjectRecord> => {
    const existing = await projectApplicationService.getById(input.id);

    if (!existing) {
      throw createCodedError('NOT_FOUND', 'Project not found.');
    }

    const updateInput: UpdateProjectInput = toProjectWriteInput(input);
    const updated = await projectApplicationService.update(
      input.id,
      updateInput,
    );

    return toProjectRecord(updated);
  },
);

/**
 * Deletes a Project record after existence is confirmed.
 */
export const deleteProject = createMutationAction(
  deleteProjectSchema,
  async (input): Promise<{ readonly id: string }> => {
    const existing = await projectApplicationService.getById(input.id);

    if (!existing) {
      throw createCodedError('NOT_FOUND', 'Project not found.');
    }

    await projectApplicationService.delete(input.id);

    return { id: input.id };
  },
);
