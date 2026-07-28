'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useState, type FormEvent, type ReactElement } from 'react';

import { Button, Callout } from '@atlas/ui';
import { Stack } from '@atlas/ui/layout';

import { signIn } from '../../lib/auth/client';

const inputClassName =
  'w-full rounded-md border border-border-default bg-surface-primary px-3 py-2 text-sm text-text-primary placeholder:text-text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background-primary';

export function LoginForm(): ReactElement {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const nextPath = searchParams.get('next') ?? '/dashboard';

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    setErrorMessage(null);
    setIsSubmitting(true);

    try {
      const result = await signIn.email({
        email,
        password,
      });

      if (result.error) {
        setErrorMessage('Invalid email or password.');
        return;
      }

      router.push(nextPath.startsWith('/dashboard') ? nextPath : '/dashboard');
      router.refresh();
    } catch {
      setErrorMessage('Unable to sign in. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form aria-labelledby="login-heading" onSubmit={handleSubmit}>
      <Stack gap={4}>
        {errorMessage ? (
          <Callout role="alert" variant="danger">
            {errorMessage}
          </Callout>
        ) : null}

        <Stack gap={2}>
          <label className="text-sm font-medium text-text-primary" htmlFor="email">
            Email
          </label>
          <input
            autoComplete="email"
            className={inputClassName}
            id="email"
            name="email"
            required
            type="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
            }}
          />
        </Stack>

        <Stack gap={2}>
          <label
            className="text-sm font-medium text-text-primary"
            htmlFor="password"
          >
            Password
          </label>
          <input
            autoComplete="current-password"
            className={inputClassName}
            id="password"
            name="password"
            required
            type="password"
            value={password}
            onChange={(event) => {
              setPassword(event.target.value);
            }}
          />
        </Stack>

        <Button className="w-full" loading={isSubmitting} type="submit">
          Sign in
        </Button>
      </Stack>
    </form>
  );
}
