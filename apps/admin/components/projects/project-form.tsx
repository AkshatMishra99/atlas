'use client';

import { useState, type FormEvent, type ReactElement } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { Button } from '@atlas/ui';
import { Stack } from '@atlas/ui/layout';

import {
  CheckboxField,
  FormActions,
  FormHeader,
  FormSection,
  ImagePickerField,
  SelectField,
  SlugField,
  TextField,
  TextareaField,
} from '../forms';
import { useToast } from '../feedback/toast';
import { LoadingButton } from '../loading';
import {
  createProject,
  isActionSuccess,
  updateProject,
} from '../../lib/actions';
import { getFirstFieldError } from '../../lib/validation';
import {
  PROJECT_STATUSES,
  type ProjectRecord,
  type ProjectStatus,
} from '../../types/project';

const STATUS_LABELS: Record<ProjectStatus, string> = {
  active: 'Active',
  completed: 'Completed',
  archived: 'Archived',
};

const STATUS_OPTIONS = PROJECT_STATUSES.map((value) => ({
  value,
  label: STATUS_LABELS[value],
}));

function isProjectStatus(value: string): value is ProjectStatus {
  return PROJECT_STATUSES.some((entry) => entry === value);
}

function toListInput(values: readonly string[]): string {
  return values.join(', ');
}

export interface ProjectFormProps {
  readonly initialProject?: ProjectRecord;
  readonly defaultDisplayOrder?: number;
}

export function ProjectForm({
  initialProject,
  defaultDisplayOrder = 0,
}: ProjectFormProps): ReactElement {
  const router = useRouter();
  const { showToast } = useToast();
  const isEditing = initialProject !== undefined;

  const [title, setTitle] = useState(initialProject?.title ?? '');
  const [slug, setSlug] = useState(initialProject?.slug ?? '');
  const [description, setDescription] = useState(
    initialProject?.description ?? '',
  );
  const [problem, setProblem] = useState(initialProject?.problem ?? '');
  const [solution, setSolution] = useState(initialProject?.solution ?? '');
  const [businessImpact, setBusinessImpact] = useState(
    initialProject?.businessImpact ?? '',
  );
  const [architecture, setArchitecture] = useState(
    initialProject?.architecture ?? '',
  );
  const [role, setRole] = useState(initialProject?.role ?? '');
  const [teamSize, setTeamSize] = useState(
    initialProject?.teamSize != null ? String(initialProject.teamSize) : '',
  );
  const [duration, setDuration] = useState(initialProject?.duration ?? '');
  const [repositoryUrl, setRepositoryUrl] = useState(
    initialProject?.repositoryUrl ?? '',
  );
  const [demoUrl, setDemoUrl] = useState(initialProject?.demoUrl ?? '');
  const [thumbnail, setThumbnail] = useState(initialProject?.thumbnail ?? '');
  const [techStack, setTechStack] = useState(
    toListInput(initialProject?.techStack ?? []),
  );
  const [status, setStatus] = useState<ProjectStatus>(
    initialProject?.status ?? 'active',
  );
  const [featured, setFeatured] = useState(initialProject?.featured ?? false);
  const [featuredOrder, setFeaturedOrder] = useState(
    initialProject?.featuredOrder != null
      ? String(initialProject.featuredOrder)
      : '',
  );
  const [published, setPublished] = useState(
    initialProject?.published ?? false,
  );
  const [displayOrder, setDisplayOrder] = useState(
    String(initialProject?.displayOrder ?? defaultDisplayOrder),
  );
  const [fieldErrors, setFieldErrors] = useState<
    Readonly<Record<string, readonly string[]>>
  >({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  function applyProject(next: ProjectRecord): void {
    setTitle(next.title);
    setSlug(next.slug);
    setDescription(next.description);
    setProblem(next.problem);
    setSolution(next.solution);
    setBusinessImpact(next.businessImpact);
    setArchitecture(next.architecture ?? '');
    setRole(next.role ?? '');
    setTeamSize(next.teamSize != null ? String(next.teamSize) : '');
    setDuration(next.duration ?? '');
    setRepositoryUrl(next.repositoryUrl ?? '');
    setDemoUrl(next.demoUrl ?? '');
    setThumbnail(next.thumbnail ?? '');
    setTechStack(toListInput(next.techStack));
    setStatus(next.status);
    setFeatured(next.featured);
    setFeaturedOrder(
      next.featuredOrder != null ? String(next.featuredOrder) : '',
    );
    setPublished(next.published);
    setDisplayOrder(String(next.displayOrder));
  }

  function buildPayload() {
    return {
      title,
      slug,
      description,
      problem,
      solution,
      businessImpact,
      architecture: architecture.length > 0 ? architecture : null,
      role: role.length > 0 ? role : null,
      teamSize,
      duration: duration.length > 0 ? duration : null,
      repositoryUrl: repositoryUrl.length > 0 ? repositoryUrl : null,
      demoUrl: demoUrl.length > 0 ? demoUrl : null,
      thumbnail: thumbnail.length > 0 ? thumbnail : null,
      techStack,
      status,
      featured,
      featuredOrder: featured ? featuredOrder : '',
      published,
      displayOrder,
    };
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    setIsSubmitting(true);
    setFieldErrors({});

    const payload = buildPayload();
    const result = isEditing
      ? await updateProject({
          id: initialProject.id,
          ...payload,
        })
      : await createProject(payload);

    if (!isActionSuccess(result)) {
      setFieldErrors(result.error.fieldErrors ?? {});
      showToast({
        title: result.error.message,
        variant: 'error',
      });
      setIsSubmitting(false);
      return;
    }

    if (isEditing) {
      applyProject(result.data);
      showToast({
        title: 'Project saved',
        description: `${result.data.title} has been updated.`,
        variant: 'success',
      });
      setIsSubmitting(false);
      router.refresh();
      return;
    }

    showToast({
      title: 'Project created',
      description: `${result.data.title} has been added.`,
      variant: 'success',
    });
    setIsSubmitting(false);
    router.push('/dashboard/projects');
    router.refresh();
  }

  return (
    <Stack gap={8}>
      <FormHeader
        description={
          isEditing
            ? 'Update this portfolio project. Changes persist to PostgreSQL.'
            : 'Add a portfolio project. Changes persist to PostgreSQL.'
        }
        title={isEditing ? 'Edit project' : 'Create project'}
      />

      <form noValidate onSubmit={(event) => void handleSubmit(event)}>
        <Stack gap={6}>
          <FormSection
            description="Title, slug, and the public-facing summary."
            title="Overview"
          >
            <TextField
              required
              error={getFirstFieldError(fieldErrors, 'title')}
              id="project-title"
              label="Title"
              name="title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
            />
            <SlugField
              description="URL-friendly identifier. Auto-generated from the title unless edited."
              error={getFirstFieldError(fieldErrors, 'slug')}
              id="project-slug"
              value={slug}
              onValueChange={setSlug}
              {...(isEditing ? {} : { sourceValue: title })}
            />
            <TextareaField
              required
              error={getFirstFieldError(fieldErrors, 'description')}
              id="project-description"
              label="Description"
              name="description"
              rows={4}
              value={description}
              onChange={(event) => setDescription(event.target.value)}
            />
          </FormSection>

          <FormSection
            description="Problem, solution, and impact. Plain text only — rich case studies ship later."
            title="Narrative"
          >
            <TextareaField
              required
              error={getFirstFieldError(fieldErrors, 'problem')}
              id="project-problem"
              label="Problem"
              name="problem"
              rows={4}
              value={problem}
              onChange={(event) => setProblem(event.target.value)}
            />
            <TextareaField
              required
              error={getFirstFieldError(fieldErrors, 'solution')}
              id="project-solution"
              label="Solution"
              name="solution"
              rows={4}
              value={solution}
              onChange={(event) => setSolution(event.target.value)}
            />
            <TextareaField
              required
              error={getFirstFieldError(fieldErrors, 'businessImpact')}
              id="project-business-impact"
              label="Business impact"
              name="businessImpact"
              rows={4}
              value={businessImpact}
              onChange={(event) => setBusinessImpact(event.target.value)}
            />
            <TextareaField
              error={getFirstFieldError(fieldErrors, 'architecture')}
              id="project-architecture"
              label="Architecture"
              name="architecture"
              rows={4}
              value={architecture}
              onChange={(event) => setArchitecture(event.target.value)}
            />
          </FormSection>

          <FormSection
            description="Delivery context and the technologies used on this project."
            title="Delivery"
          >
            <div className="grid gap-4 md:grid-cols-2">
              <TextField
                error={getFirstFieldError(fieldErrors, 'role')}
                id="project-role"
                label="Role"
                name="role"
                value={role}
                onChange={(event) => setRole(event.target.value)}
              />
              <TextField
                error={getFirstFieldError(fieldErrors, 'duration')}
                id="project-duration"
                label="Duration"
                name="duration"
                value={duration}
                onChange={(event) => setDuration(event.target.value)}
              />
            </div>
            <TextField
              error={getFirstFieldError(fieldErrors, 'teamSize')}
              id="project-team-size"
              inputMode="numeric"
              label="Team size"
              min={1}
              name="teamSize"
              type="number"
              value={teamSize}
              onChange={(event) => setTeamSize(event.target.value)}
            />
            <TextareaField
              description="Comma-separated list of technologies."
              error={getFirstFieldError(fieldErrors, 'techStack')}
              id="project-tech-stack"
              label="Technologies"
              name="techStack"
              rows={3}
              value={techStack}
              onChange={(event) => setTechStack(event.target.value)}
            />
          </FormSection>

          <FormSection
            description="Repository, demo, and thumbnail URL. Media uploads ship with the media module."
            title="Links & media"
          >
            <div className="grid gap-4 md:grid-cols-2">
              <TextField
                error={getFirstFieldError(fieldErrors, 'repositoryUrl')}
                id="project-repository-url"
                label="Repository URL"
                name="repositoryUrl"
                value={repositoryUrl}
                onChange={(event) => setRepositoryUrl(event.target.value)}
              />
              <TextField
                error={getFirstFieldError(fieldErrors, 'demoUrl')}
                id="project-demo-url"
                label="Demo URL"
                name="demoUrl"
                value={demoUrl}
                onChange={(event) => setDemoUrl(event.target.value)}
              />
            </div>
            <ImagePickerField
              description="Thumbnail URL. Upload support ships with the media module."
              error={getFirstFieldError(fieldErrors, 'thumbnail')}
              id="project-thumbnail"
              label="Thumbnail"
              name="thumbnail"
              value={thumbnail}
              onChange={setThumbnail}
            />
          </FormSection>

          <FormSection
            description="Status, featured placement, publication, and list order."
            title="Publishing"
          >
            <SelectField
              required
              error={getFirstFieldError(fieldErrors, 'status')}
              id="project-status"
              label="Status"
              name="status"
              options={STATUS_OPTIONS}
              value={status}
              onChange={(event) => {
                if (isProjectStatus(event.target.value)) {
                  setStatus(event.target.value);
                }
              }}
            />
            <CheckboxField
              checked={featured}
              description="Featured projects can receive a dedicated featured order."
              error={getFirstFieldError(fieldErrors, 'featured')}
              id="project-featured"
              label="Featured"
              name="featured"
              onChange={(event) => {
                const nextFeatured = event.target.checked;
                setFeatured(nextFeatured);
                if (!nextFeatured) {
                  setFeaturedOrder('');
                }
              }}
            />
            <TextField
              disabled={!featured}
              description={
                featured
                  ? undefined
                  : 'Featured order is disabled unless this project is featured.'
              }
              error={getFirstFieldError(fieldErrors, 'featuredOrder')}
              id="project-featured-order"
              inputMode="numeric"
              label="Featured order"
              min={0}
              name="featuredOrder"
              type="number"
              value={featured ? featuredOrder : ''}
              onChange={(event) => setFeaturedOrder(event.target.value)}
            />
            <CheckboxField
              checked={published}
              description="Published projects are eligible for the public portfolio once that migration ships."
              error={getFirstFieldError(fieldErrors, 'published')}
              id="project-published"
              label="Published"
              name="published"
              onChange={(event) => setPublished(event.target.checked)}
            />
            <TextField
              required
              error={getFirstFieldError(fieldErrors, 'displayOrder')}
              id="project-display-order"
              inputMode="numeric"
              label="Display order"
              min={0}
              name="displayOrder"
              type="number"
              value={displayOrder}
              onChange={(event) => setDisplayOrder(event.target.value)}
            />
          </FormSection>

          <FormActions>
            <Button asChild disabled={isSubmitting} variant="secondary">
              <Link href="/dashboard/projects">Cancel</Link>
            </Button>
            <LoadingButton loading={isSubmitting} type="submit">
              {isEditing ? 'Save project' : 'Create project'}
            </LoadingButton>
          </FormActions>
        </Stack>
      </form>
    </Stack>
  );
}
