'use client';

import { useRouter } from 'next/navigation';
import { useState, type ReactElement } from 'react';

import { Button } from '@atlas/ui';

import { signOut } from '../../lib/auth/client';

interface LogoutButtonProps {
  readonly className?: string;
}

export function LogoutButton({
  className,
}: LogoutButtonProps): ReactElement {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  async function handleLogout(): Promise<void> {
    setIsLoading(true);

    try {
      await signOut();
      router.push('/login');
      router.refresh();
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Button
      {...(className ? { className } : {})}
      loading={isLoading}
      size="sm"
      type="button"
      variant="ghost"
      onClick={() => {
        void handleLogout();
      }}
    >
      Log out
    </Button>
  );
}
