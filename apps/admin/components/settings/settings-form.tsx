'use client';

import { useState, type FormEvent, type ReactElement } from 'react';
import { useRouter } from 'next/navigation';

import type { SiteSettings } from '@atlas/database';
import { Stack } from '@atlas/ui/layout';

import { FormActions, FormHeader, FormSection, SwitchField, TextField, TextareaField } from '../forms';
import { useToast } from '../feedback/toast';
import { LoadingButton } from '../loading';
import { isActionSuccess, saveSiteSettings } from '../../lib/actions';
import { getFirstFieldError } from '../../lib/validation';

export interface SettingsFormProps {
  readonly initialSettings: SiteSettings;
  /** What the site uses when the title is left empty. */
  readonly fallbackTitle: string;
  /** What the site uses when the description is left empty. */
  readonly fallbackDescription: string;
}

function counter(value: string, limit: number): string {
  return `${value.trim().length} / ${limit} characters`;
}

export function SettingsForm({
  initialSettings,
  fallbackTitle,
  fallbackDescription,
}: SettingsFormProps): ReactElement {
  const router = useRouter();
  const { showToast } = useToast();

  const [siteTitle, setSiteTitle] = useState(initialSettings.siteTitle);
  const [seoDescription, setSeoDescription] = useState(initialSettings.seoDescription);
  const [openToWork, setOpenToWork] = useState(initialSettings.openToWork);
  const [availabilityNote, setAvailabilityNote] = useState(initialSettings.availabilityNote);
  const [fieldErrors, setFieldErrors] = useState<Readonly<Record<string, readonly string[]>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    setIsSubmitting(true);
    setFieldErrors({});

    const result = await saveSiteSettings({ siteTitle, seoDescription, openToWork, availabilityNote });

    if (!isActionSuccess(result)) {
      setFieldErrors(result.error.fieldErrors ?? {});
      showToast({ title: result.error.message, variant: 'error' });
      setIsSubmitting(false);
      return;
    }

    showToast({ title: 'Settings saved', description: 'The portfolio is updated.', variant: 'success' });
    setIsSubmitting(false);
    router.refresh();
  }

  return (
    <form noValidate onSubmit={(event) => void handleSubmit(event)}>
      <Stack gap={6}>
        <FormHeader
          description="How the portfolio appears in search results and link previews, and whether you're open to new roles."
          title="Settings"
        />

        <FormSection
          description="Leave a field empty to use the value shown in it."
          title="Search and sharing"
        >
          <TextField
            description={counter(siteTitle, 70)}
            error={getFirstFieldError(fieldErrors, 'siteTitle')}
            id="settings-site-title"
            label="Site title"
            maxLength={70}
            name="siteTitle"
            placeholder={fallbackTitle}
            value={siteTitle}
            onChange={(event) => setSiteTitle(event.target.value)}
          />
          <TextareaField
            description={counter(seoDescription, 160)}
            error={getFirstFieldError(fieldErrors, 'seoDescription')}
            id="settings-seo-description"
            label="Search description"
            maxLength={160}
            name="seoDescription"
            placeholder={fallbackDescription}
            rows={3}
            value={seoDescription}
            onChange={(event) => setSeoDescription(event.target.value)}
          />
        </FormSection>

        <FormSection
          description="Shown in the hero and the Contact section."
          title="Availability"
        >
          <SwitchField
            checked={openToWork}
            description="Adds an “Open to new roles” status to the hero."
            id="settings-open-to-work"
            label="Open to new roles"
            onCheckedChange={setOpenToWork}
          />
          <TextareaField
            required
            description="The line under “Let's connect”."
            error={getFirstFieldError(fieldErrors, 'availabilityNote')}
            id="settings-availability-note"
            label="Availability note"
            maxLength={280}
            name="availabilityNote"
            rows={3}
            value={availabilityNote}
            onChange={(event) => setAvailabilityNote(event.target.value)}
          />
        </FormSection>

        <FormActions>
          <LoadingButton loading={isSubmitting} type="submit">
            Save settings
          </LoadingButton>
        </FormActions>
      </Stack>
    </form>
  );
}
