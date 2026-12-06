'use client';

import { useState, type FormEvent, type ReactElement } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { Button } from '@atlas/ui';
import { Stack } from '@atlas/ui/layout';

import {
  CheckboxField,
  DateField,
  FormActions,
  FormHeader,
  FormSection,
  ImagePickerField,
  SelectField,
  TextField,
  TextareaField,
} from '../forms';
import { useToast } from '../feedback/toast';
import { LoadingButton } from '../loading';
import {
  createExperience,
  isActionSuccess,
  updateExperience,
} from '../../lib/actions';
import { getFirstFieldError } from '../../lib/validation';
import {
  EXPERIENCE_EMPLOYMENT_TYPES,
  type ExperienceEmploymentType,
  type ExperienceRecord,
} from '../../types/experience';

const EMPLOYMENT_TYPE_LABELS: Record<ExperienceEmploymentType, string> = {
  'full-time': 'Full-time',
  'part-time': 'Part-time',
  contract: 'Contract',
  freelance: 'Freelance',
  internship: 'Internship',
};

const EMPLOYMENT_TYPE_OPTIONS = EXPERIENCE_EMPLOYMENT_TYPES.map((value) => ({
  value,
  label: EMPLOYMENT_TYPE_LABELS[value],
}));

function isEmploymentType(value: string): value is ExperienceEmploymentType {
  return EXPERIENCE_EMPLOYMENT_TYPES.some((entry) => entry === value);
}

function toTechnologiesInput(values: readonly string[]): string {
  return values.join(', ');
}

export interface ExperienceFormProps {
  readonly initialExperience?: ExperienceRecord;
  readonly defaultDisplayOrder?: number;
}

export function ExperienceForm({
  initialExperience,
  defaultDisplayOrder = 0,
}: ExperienceFormProps): ReactElement {
  const router = useRouter();
  const { showToast } = useToast();
  const isEditing = initialExperience !== undefined;

  const [company, setCompany] = useState(initialExperience?.company ?? '');
  const [role, setRole] = useState(initialExperience?.role ?? '');
  const [location, setLocation] = useState(initialExperience?.location ?? '');
  const [employmentType, setEmploymentType] = useState<ExperienceEmploymentType>(
    initialExperience?.employmentType ?? 'full-time',
  );
  const [companyLogo, setCompanyLogo] = useState(
    initialExperience?.companyLogo ?? '',
  );
  const [technologies, setTechnologies] = useState(
    toTechnologiesInput(initialExperience?.technologies ?? []),
  );
  const [startDate, setStartDate] = useState(initialExperience?.startDate ?? '');
  const [endDate, setEndDate] = useState(initialExperience?.endDate ?? '');
  const [current, setCurrent] = useState(initialExperience?.current ?? false);
  const [summary, setSummary] = useState(initialExperience?.summary ?? '');
  const [achievements, setAchievements] = useState(
    (initialExperience?.achievements ?? []).join('\n'),
  );
  const [displayOrder, setDisplayOrder] = useState(
    String(initialExperience?.displayOrder ?? defaultDisplayOrder),
  );
  const [fieldErrors, setFieldErrors] = useState<
    Readonly<Record<string, readonly string[]>>
  >({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  function buildPayload() {
    return {
      company,
      role,
      location: location.length > 0 ? location : null,
      employmentType,
      companyLogo: companyLogo.length > 0 ? companyLogo : null,
      technologies,
      startDate,
      endDate: current ? '' : endDate,
      current,
      summary,
      achievements,
      displayOrder,
    };
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    setIsSubmitting(true);
    setFieldErrors({});

    const payload = buildPayload();
    const result = isEditing
      ? await updateExperience({
          id: initialExperience.id,
          ...payload,
        })
      : await createExperience(payload);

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
            title: 'Experience saved',
            description: `${result.data.role} at ${result.data.company} has been updated.`,
            variant: 'success',
          }
        : {
            title: 'Experience created',
            description: `${result.data.role} at ${result.data.company} has been added.`,
            variant: 'success',
          },
    );
    setIsSubmitting(false);
    router.push('/dashboard/experience');
    router.refresh();
  }

  return (
    <Stack gap={8}>
      <FormHeader
        description={
          isEditing
            ? 'Update this professional experience entry. Changes persist to PostgreSQL.'
            : 'Add a professional experience entry. Changes persist to PostgreSQL.'
        }
        title={isEditing ? 'Edit experience' : 'Create experience'}
      />

      <form noValidate onSubmit={(event) => void handleSubmit(event)}>
        <Stack gap={6}>
          <FormSection
            description="Company, role, and where the work took place."
            title="Role"
          >
            <div className="grid gap-4 md:grid-cols-2">
              <TextField
                required
                autoComplete="organization"
                error={getFirstFieldError(fieldErrors, 'company')}
                id="experience-company"
                label="Company"
                name="company"
                value={company}
                onChange={(event) => setCompany(event.target.value)}
              />
              <TextField
                required
                error={getFirstFieldError(fieldErrors, 'role')}
                id="experience-role"
                label="Role"
                name="role"
                value={role}
                onChange={(event) => setRole(event.target.value)}
              />
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <TextField
                error={getFirstFieldError(fieldErrors, 'location')}
                id="experience-location"
                label="Location"
                name="location"
                value={location}
                onChange={(event) => setLocation(event.target.value)}
              />
              <SelectField
                required
                error={getFirstFieldError(fieldErrors, 'employmentType')}
                id="experience-employment-type"
                label="Employment type"
                name="employmentType"
                options={EMPLOYMENT_TYPE_OPTIONS}
                value={employmentType}
                onChange={(event) => {
                  if (isEmploymentType(event.target.value)) {
                    setEmploymentType(event.target.value);
                  }
                }}
              />
            </div>
          </FormSection>

          <FormSection
            description="Mark a current role to keep the end date empty. Past roles require an end date."
            title="Dates"
          >
            <CheckboxField
              checked={current}
              description="When checked, this role is treated as present and the end date is disabled."
              error={getFirstFieldError(fieldErrors, 'current')}
              id="experience-current"
              label="Current position"
              name="current"
              onChange={(event) => {
                const nextCurrent = event.target.checked;
                setCurrent(nextCurrent);
                if (nextCurrent) {
                  setEndDate('');
                }
              }}
            />
            <div className="grid gap-4 md:grid-cols-2">
              <DateField
                required
                error={getFirstFieldError(fieldErrors, 'startDate')}
                id="experience-start-date"
                label="Start date"
                name="startDate"
                value={startDate}
                onChange={(event) => setStartDate(event.target.value)}
              />
              <DateField
                required={!current}
                disabled={current}
                description={
                  current
                    ? 'End date is disabled while this is a current position.'
                    : undefined
                }
                error={getFirstFieldError(fieldErrors, 'endDate')}
                id="experience-end-date"
                label="End date"
                name="endDate"
                value={current ? '' : endDate}
                onChange={(event) => setEndDate(event.target.value)}
              />
            </div>
          </FormSection>

          <FormSection
            description="Narrative and technologies used in this role."
            title="Summary"
          >
            <TextareaField
              required
              error={getFirstFieldError(fieldErrors, 'summary')}
              id="experience-summary"
              label="Summary"
              name="summary"
              rows={5}
              value={summary}
              onChange={(event) => setSummary(event.target.value)}
            />
            <TextareaField
              description="One per line. Shown as bullet points under this role on the portfolio."
              error={getFirstFieldError(fieldErrors, 'achievements')}
              id="experience-achievements"
              label="Achievements"
              name="achievements"
              rows={5}
              value={achievements}
              onChange={(event) => setAchievements(event.target.value)}
            />
            <TextareaField
              description="Comma-separated list of technologies."
              error={getFirstFieldError(fieldErrors, 'technologies')}
              id="experience-technologies"
              label="Technologies"
              name="technologies"
              rows={3}
              value={technologies}
              onChange={(event) => setTechnologies(event.target.value)}
            />
          </FormSection>

          <FormSection
            description="Display order controls timeline sequence. Company logo is a URL until the media module ships."
            title="Display & media"
          >
            <TextField
              required
              error={getFirstFieldError(fieldErrors, 'displayOrder')}
              id="experience-display-order"
              inputMode="numeric"
              label="Display order"
              min={0}
              name="displayOrder"
              type="number"
              value={displayOrder}
              onChange={(event) => setDisplayOrder(event.target.value)}
            />
            <ImagePickerField
              description="Company logo URL. Upload support ships with the media module."
              error={getFirstFieldError(fieldErrors, 'companyLogo')}
              id="experience-company-logo"
              label="Company logo"
              name="companyLogo"
              value={companyLogo}
              onChange={setCompanyLogo}
            />
          </FormSection>

          <FormActions>
            <Button asChild disabled={isSubmitting} variant="secondary">
              <Link href="/dashboard/experience">Cancel</Link>
            </Button>
            <LoadingButton loading={isSubmitting} type="submit">
              {isEditing ? 'Save experience' : 'Create experience'}
            </LoadingButton>
          </FormActions>
        </Stack>
      </form>
    </Stack>
  );
}
