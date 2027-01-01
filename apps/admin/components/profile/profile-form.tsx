'use client';

import { useState, type FormEvent, type ReactElement } from 'react';
import { useRouter } from 'next/navigation';

import { Button } from '@atlas/ui';
import { Stack } from '@atlas/ui/layout';

import {
  FormActions,
  FormHeader,
  FormSection,
  MediaField,
  TextField,
  TextareaField,
} from '../forms';
import { useToast } from '../feedback/toast';
import { LoadingButton } from '../loading';
import { getProfile, isActionSuccess, updateProfile } from '../../lib/actions';
import { getFirstFieldError } from '../../lib/validation';
import type { ProfileRecord } from '../../types/profile';

export interface ProfileFormProps {
  readonly initialProfile: ProfileRecord;
}

export function ProfileForm({
  initialProfile,
}: ProfileFormProps): ReactElement {
  const router = useRouter();
  const { showToast } = useToast();

  const [profile, setProfile] = useState<ProfileRecord>(initialProfile);
  const [name, setName] = useState(initialProfile.name);
  const [title, setTitle] = useState(initialProfile.title);
  const [valueProposition, setValueProposition] = useState(
    initialProfile.valueProposition,
  );
  const [summary, setSummary] = useState(initialProfile.summary);
  const [location, setLocation] = useState(initialProfile.location);
  const [resumeUrl, setResumeUrl] = useState(initialProfile.resumeUrl);
  const [profileImage, setProfileImage] = useState(
    initialProfile.profileImage ?? '',
  );
  const [introduction, setIntroduction] = useState(initialProfile.introduction);
  const [coreExpertise, setCoreExpertise] = useState(
    initialProfile.coreExpertise.join(', '),
  );
  const [careerHighlights, setCareerHighlights] = useState(
    initialProfile.careerHighlights.join('\n'),
  );
  const [technologies, setTechnologies] = useState(
    initialProfile.technologies.join(', '),
  );
  const [fieldErrors, setFieldErrors] = useState<
    Readonly<Record<string, readonly string[]>>
  >({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isReloading, setIsReloading] = useState(false);

  function applyProfile(next: ProfileRecord): void {
    setProfile(next);
    setName(next.name);
    setTitle(next.title);
    setValueProposition(next.valueProposition);
    setSummary(next.summary);
    setLocation(next.location);
    setResumeUrl(next.resumeUrl);
    setProfileImage(next.profileImage ?? '');
    setIntroduction(next.introduction);
    setCoreExpertise(next.coreExpertise.join(', '));
    setCareerHighlights(next.careerHighlights.join('\n'));
    setTechnologies(next.technologies.join(', '));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    setIsSubmitting(true);
    setFieldErrors({});

    const result = await updateProfile({
      id: profile.id,
      name,
      title,
      valueProposition,
      summary,
      location,
      resumeUrl,
      profileImage: profileImage.length > 0 ? profileImage : null,
      introduction,
      coreExpertise,
      careerHighlights,
      technologies,
    });

    if (!isActionSuccess(result)) {
      setFieldErrors(result.error.fieldErrors ?? {});
      showToast({
        title: result.error.message,
        variant: 'error',
      });
      setIsSubmitting(false);
      return;
    }

    applyProfile(result.data);
    showToast({
      title: 'Profile saved',
      description: 'Your portfolio profile has been updated.',
      variant: 'success',
    });
    setIsSubmitting(false);
    router.refresh();
  }

  async function handleReload(): Promise<void> {
    setIsReloading(true);
    setFieldErrors({});

    const result = await getProfile({});

    if (!isActionSuccess(result)) {
      showToast({
        title: result.error.message,
        variant: 'error',
      });
      setIsReloading(false);
      return;
    }

    applyProfile(result.data);
    showToast({
      title: 'Profile reloaded',
      description: 'Latest values loaded from the database.',
      variant: 'info',
    });
    setIsReloading(false);
    router.refresh();
  }

  const updatedLabel = new Intl.DateTimeFormat(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(profile.updatedAt));

  return (
    <Stack gap={8}>
      <FormHeader
        actions={
          <Button
            disabled={isSubmitting || isReloading}
            type="button"
            variant="secondary"
            onClick={() => {
              void handleReload();
            }}
          >
            {isReloading ? 'Reloading…' : 'Reload'}
          </Button>
        }
        description="Edit the single portfolio profile used by Atlas CMS. Changes persist to PostgreSQL."
        title="Profile"
      />

      <p className="text-sm text-text-secondary">
        Last updated {updatedLabel}
      </p>

      <form noValidate onSubmit={(event) => void handleSubmit(event)}>
        <Stack gap={6}>
          <FormSection
            description="Core identity fields shown across the portfolio."
            title="Identity"
          >
            <div className="grid gap-4 md:grid-cols-2">
              <TextField
                required
                autoComplete="name"
                error={getFirstFieldError(fieldErrors, 'name')}
                id="profile-name"
                label="Name"
                name="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
              <TextField
                required
                error={getFirstFieldError(fieldErrors, 'title')}
                id="profile-title"
                label="Title"
                name="title"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
              />
            </div>
            <TextField
              required
              error={getFirstFieldError(fieldErrors, 'location')}
              id="profile-location"
              label="Location"
              name="location"
              value={location}
              onChange={(event) => setLocation(event.target.value)}
            />
          </FormSection>

          <FormSection
            description="Narrative content that describes your professional positioning."
            title="Narrative"
          >
            <TextareaField
              required
              error={getFirstFieldError(fieldErrors, 'valueProposition')}
              id="profile-value-proposition"
              label="Value proposition"
              name="valueProposition"
              rows={3}
              value={valueProposition}
              onChange={(event) => setValueProposition(event.target.value)}
            />
            <TextareaField
              required
              error={getFirstFieldError(fieldErrors, 'summary')}
              id="profile-summary"
              label="Summary"
              name="summary"
              rows={6}
              value={summary}
              onChange={(event) => setSummary(event.target.value)}
            />
            <TextareaField
              description="Opening line of the About section, in your own voice."
              error={getFirstFieldError(fieldErrors, 'introduction')}
              id="profile-introduction"
              label="Introduction"
              name="introduction"
              rows={3}
              value={introduction}
              onChange={(event) => setIntroduction(event.target.value)}
            />
          </FormSection>

          <FormSection
            description="Shown in the About section of the portfolio."
            title="Expertise"
          >
            <TextareaField
              description="Comma-separated, e.g. Frontend architecture, Design systems."
              error={getFirstFieldError(fieldErrors, 'coreExpertise')}
              id="profile-core-expertise"
              label="Core expertise"
              name="coreExpertise"
              rows={2}
              value={coreExpertise}
              onChange={(event) => setCoreExpertise(event.target.value)}
            />
            <TextareaField
              description="One per line."
              error={getFirstFieldError(fieldErrors, 'careerHighlights')}
              id="profile-career-highlights"
              label="Career highlights"
              name="careerHighlights"
              rows={5}
              value={careerHighlights}
              onChange={(event) => setCareerHighlights(event.target.value)}
            />
            <TextareaField
              description="Comma-separated."
              error={getFirstFieldError(fieldErrors, 'technologies')}
              id="profile-technologies"
              label="Technologies I work with"
              name="technologies"
              rows={3}
              value={technologies}
              onChange={(event) => setTechnologies(event.target.value)}
            />
          </FormSection>

          <FormSection
            description="Your resume and profile photo. Upload a file or paste a link."
            title="Links & media"
          >
            <MediaField
              required
              description="The portfolio's Download resume buttons link here."
              error={getFirstFieldError(fieldErrors, 'resumeUrl')}
              folder="resume"
              id="profile-resume-url"
              kind="document"
              label="Resume"
              name="resumeUrl"
              placeholder="/resume.pdf"
              value={resumeUrl}
              onChange={setResumeUrl}
            />
            <MediaField
              folder="profile"
              kind="image"
              error={getFirstFieldError(fieldErrors, 'profileImage')}
              id="profile-image"
              label="Avatar / profile image"
              name="profileImage"
              value={profileImage}
              onChange={setProfileImage}
            />
          </FormSection>

          <FormActions>
            <LoadingButton loading={isSubmitting} type="submit">
              Save profile
            </LoadingButton>
          </FormActions>
        </Stack>
      </form>
    </Stack>
  );
}
