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
  SelectField,
  SlugField,
  TextField,
  TextareaField,
} from '../forms';
import { useToast } from '../feedback/toast';
import { LoadingButton } from '../loading';
import { createSkill, isActionSuccess, updateSkill } from '../../lib/actions';
import { getFirstFieldError } from '../../lib/validation';
import {
  SKILL_CATEGORIES,
  SKILL_LEVEL_LABELS,
  SKILL_LEVELS,
  type SkillCategory,
  type SkillLevel,
  type SkillRecord,
} from '../../types/skill';

const CATEGORY_OPTIONS = SKILL_CATEGORIES.map((value) => ({
  value,
  label: value,
}));

const LEVEL_OPTIONS = SKILL_LEVELS.map((value) => ({
  value,
  label: SKILL_LEVEL_LABELS[value],
}));

function isSkillCategory(value: string): value is SkillCategory {
  return SKILL_CATEGORIES.some((entry) => entry === value);
}

function isSkillLevel(value: string): value is SkillLevel {
  return SKILL_LEVELS.some((entry) => entry === value);
}

export interface SkillFormProps {
  readonly initialSkill?: SkillRecord;
  readonly defaultDisplayOrder?: number;
}

export function SkillForm({
  initialSkill,
  defaultDisplayOrder = 0,
}: SkillFormProps): ReactElement {
  const router = useRouter();
  const { showToast } = useToast();
  const isEditing = initialSkill !== undefined;

  const [name, setName] = useState(initialSkill?.name ?? '');
  const [slug, setSlug] = useState(initialSkill?.slug ?? '');
  const [description, setDescription] = useState(
    initialSkill?.description ?? '',
  );
  const [category, setCategory] = useState<SkillCategory>(
    initialSkill?.category ?? 'Frontend',
  );
  const [level, setLevel] = useState<SkillLevel>(
    initialSkill?.level ?? 'intermediate',
  );
  const [featured, setFeatured] = useState(initialSkill?.featured ?? false);
  const [featuredOrder, setFeaturedOrder] = useState(
    initialSkill?.featuredOrder != null
      ? String(initialSkill.featuredOrder)
      : '',
  );
  const [published, setPublished] = useState(initialSkill?.published ?? true);
  const [displayOrder, setDisplayOrder] = useState(
    String(initialSkill?.displayOrder ?? defaultDisplayOrder),
  );
  const [fieldErrors, setFieldErrors] = useState<
    Readonly<Record<string, readonly string[]>>
  >({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  function buildPayload() {
    return {
      name,
      slug,
      category,
      description: description.length > 0 ? description : null,
      level,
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
      ? await updateSkill({
          id: initialSkill.id,
          ...payload,
        })
      : await createSkill(payload);

    if (!isActionSuccess(result)) {
      setFieldErrors(result.error.fieldErrors ?? {});
      showToast({
        title: result.error.message,
        variant: 'error',
      });
      setIsSubmitting(false);
      return;
    }

    showToast(
      isEditing
        ? {
            title: 'Skill saved',
            description: `${result.data.name} has been updated.`,
            variant: 'success',
          }
        : {
            title: 'Skill created',
            description: `${result.data.name} has been added.`,
            variant: 'success',
          },
    );
    setIsSubmitting(false);
    router.push('/dashboard/skills');
    router.refresh();
  }

  return (
    <Stack gap={8}>
      <FormHeader
        description={
          isEditing
            ? 'Update this skill. Changes persist to PostgreSQL.'
            : 'Add a skill. Changes persist to PostgreSQL.'
        }
        title={isEditing ? 'Edit skill' : 'Create skill'}
      />

      <form noValidate onSubmit={(event) => void handleSubmit(event)}>
        <Stack gap={6}>
          <FormSection
            description="Name, slug, and an optional short description."
            title="Basic information"
          >
            <TextField
              required
              error={getFirstFieldError(fieldErrors, 'name')}
              id="skill-name"
              label="Name"
              name="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
            <SlugField
              description="URL-friendly identifier. Auto-generated from the name unless edited."
              error={getFirstFieldError(fieldErrors, 'slug')}
              id="skill-slug"
              value={slug}
              onValueChange={setSlug}
              {...(isEditing ? {} : { sourceValue: name })}
            />
            <TextareaField
              error={getFirstFieldError(fieldErrors, 'description')}
              id="skill-description"
              label="Description"
              name="description"
              rows={3}
              value={description}
              onChange={(event) => setDescription(event.target.value)}
            />
          </FormSection>

          <FormSection
            description="Group skills by category and proficiency."
            title="Classification"
          >
            <div className="grid gap-4 md:grid-cols-2">
              <SelectField
                required
                error={getFirstFieldError(fieldErrors, 'category')}
                id="skill-category"
                label="Category"
                name="category"
                options={CATEGORY_OPTIONS}
                value={category}
                onChange={(event) => {
                  if (isSkillCategory(event.target.value)) {
                    setCategory(event.target.value);
                  }
                }}
              />
              <SelectField
                required
                error={getFirstFieldError(fieldErrors, 'level')}
                id="skill-level"
                label="Level"
                name="level"
                options={LEVEL_OPTIONS}
                value={level}
                onChange={(event) => {
                  if (isSkillLevel(event.target.value)) {
                    setLevel(event.target.value);
                  }
                }}
              />
            </div>
          </FormSection>

          <FormSection
            description="Publication, featured placement, and list order."
            title="Visibility"
          >
            <CheckboxField
              checked={published}
              description="Unpublished skills remain available in Admin and are distinguishable in the list."
              error={getFirstFieldError(fieldErrors, 'published')}
              id="skill-published"
              label="Published"
              name="published"
              onChange={(event) => setPublished(event.target.checked)}
            />
            <CheckboxField
              checked={featured}
              description="Featured skills can receive a dedicated featured order."
              error={getFirstFieldError(fieldErrors, 'featured')}
              id="skill-featured"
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
                  : 'Featured order is disabled unless this skill is featured.'
              }
              error={getFirstFieldError(fieldErrors, 'featuredOrder')}
              id="skill-featured-order"
              inputMode="numeric"
              label="Featured order"
              min={0}
              name="featuredOrder"
              type="number"
              value={featured ? featuredOrder : ''}
              onChange={(event) => setFeaturedOrder(event.target.value)}
            />
            <TextField
              required
              error={getFirstFieldError(fieldErrors, 'displayOrder')}
              id="skill-display-order"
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
              <Link href="/dashboard/skills">Cancel</Link>
            </Button>
            <LoadingButton loading={isSubmitting} type="submit">
              {isEditing ? 'Save skill' : 'Create skill'}
            </LoadingButton>
          </FormActions>
        </Stack>
      </form>
    </Stack>
  );
}
