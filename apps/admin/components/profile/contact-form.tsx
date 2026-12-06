'use client';

import { useState, type FormEvent, type ReactElement } from 'react';
import { useRouter } from 'next/navigation';

import { Stack } from '@atlas/ui/layout';

import { FormActions, FormSection, TextField } from '../forms';
import { useToast } from '../feedback/toast';
import { LoadingButton } from '../loading';
import { isActionSuccess, saveContact } from '../../lib/actions';
import { getFirstFieldError } from '../../lib/validation';
import type { ContactRecord } from '../../types/contact';

export interface ContactFormProps {
  readonly initialContact: ContactRecord;
}

/** The single contact record behind the portfolio's Contact section and social links. */
export function ContactForm({ initialContact }: ContactFormProps): ReactElement {
  const router = useRouter();
  const { showToast } = useToast();

  const [id, setId] = useState(initialContact.id);
  const [email, setEmail] = useState(initialContact.email);
  const [github, setGithub] = useState(initialContact.github);
  const [linkedin, setLinkedin] = useState(initialContact.linkedin);
  const [website, setWebsite] = useState(initialContact.website ?? '');
  const [fieldErrors, setFieldErrors] = useState<
    Readonly<Record<string, readonly string[]>>
  >({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    setIsSubmitting(true);
    setFieldErrors({});

    const result = await saveContact({
      id,
      email,
      github,
      linkedin,
      website: website.length > 0 ? website : null,
    });

    if (!isActionSuccess(result)) {
      setFieldErrors(result.error.fieldErrors ?? {});
      showToast({ title: result.error.message, variant: 'error' });
      setIsSubmitting(false);
      return;
    }

    setId(result.data.id);
    showToast({
      title: 'Contact details saved',
      description: 'The portfolio Contact section uses these links.',
      variant: 'success',
    });
    setIsSubmitting(false);
    router.refresh();
  }

  return (
    <form noValidate onSubmit={(event) => void handleSubmit(event)}>
      <Stack gap={6}>
        <FormSection
          description="Shown in the portfolio's Contact section and hero links."
          title="Contact details"
        >
          <TextField
            required
            autoComplete="email"
            error={getFirstFieldError(fieldErrors, 'email')}
            id="contact-email"
            label="Email"
            name="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
          <div className="grid gap-4 md:grid-cols-2">
            <TextField
              required
              error={getFirstFieldError(fieldErrors, 'github')}
              id="contact-github"
              label="GitHub URL"
              name="github"
              placeholder="https://github.com/username"
              type="url"
              value={github}
              onChange={(event) => setGithub(event.target.value)}
            />
            <TextField
              required
              error={getFirstFieldError(fieldErrors, 'linkedin')}
              id="contact-linkedin"
              label="LinkedIn URL"
              name="linkedin"
              placeholder="https://www.linkedin.com/in/username"
              type="url"
              value={linkedin}
              onChange={(event) => setLinkedin(event.target.value)}
            />
          </div>
          <TextField
            error={getFirstFieldError(fieldErrors, 'website')}
            id="contact-website"
            label="Website"
            name="website"
            placeholder="https://"
            type="url"
            value={website}
            onChange={(event) => setWebsite(event.target.value)}
          />
        </FormSection>

        <FormActions>
          <LoadingButton loading={isSubmitting} type="submit">
            Save contact details
          </LoadingButton>
        </FormActions>
      </Stack>
    </form>
  );
}
