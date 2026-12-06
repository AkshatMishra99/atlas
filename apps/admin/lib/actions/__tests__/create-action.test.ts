import { beforeEach, describe, expect, it, vi } from 'vitest';
import { z } from 'zod';

const { getServerSession } = vi.hoisted(() => ({
  getServerSession: vi.fn(),
}));

vi.mock('../../auth/session', () => ({ getServerSession }));
vi.mock('../../portfolio/revalidate', () => ({ revalidatePortfolio: vi.fn() }));

import { isActionFailure, isActionSuccess } from '../action-result';
import { createAction } from '../create-action';

beforeEach(() => {
  getServerSession.mockResolvedValue({ user: { id: 'admin' } });
});

describe('createAction', () => {
  const schema = z.object({
    name: z.string().min(1, 'Name is required'),
  });

  it('returns validated data on success', async () => {
    const action = createAction(schema, async (input) => input);
    const result = await action({ name: 'Atlas' });

    expect(isActionSuccess(result)).toBe(true);
    if (isActionSuccess(result)) {
      expect(result.data.name).toBe('Atlas');
    }
  });

  it('returns field errors on validation failure', async () => {
    const action = createAction(schema, async (input) => input);
    const result = await action({ name: '' });

    expect(isActionFailure(result)).toBe(true);
    if (isActionFailure(result)) {
      expect(result.error.code).toBe('VALIDATION');
      expect(result.error.fieldErrors?.name?.[0]).toBe('Name is required');
    }
  });

  it('refuses to run without an admin session', async () => {
    getServerSession.mockResolvedValue(null);
    const handler = vi.fn(async (input: { name: string }) => input);
    const action = createAction(schema, handler);
    const result = await action({ name: 'Atlas' });

    expect(handler).not.toHaveBeenCalled();
    expect(isActionFailure(result)).toBe(true);
    if (isActionFailure(result)) {
      expect(result.error.code).toBe('UNAUTHORIZED');
    }
  });

  it('treats a failing session lookup as signed out', async () => {
    getServerSession.mockRejectedValue(new Error('auth backend down'));
    const handler = vi.fn(async (input: { name: string }) => input);
    const result = await createAction(schema, handler)({ name: 'Atlas' });

    expect(handler).not.toHaveBeenCalled();
    expect(isActionFailure(result) && result.error.code).toBe('UNAUTHORIZED');
  });

  it('returns internal failure for unexpected errors', async () => {
    const action = createAction(schema, async () => {
      throw new Error('Unexpected');
    });
    const result = await action({ name: 'Atlas' });

    expect(isActionFailure(result)).toBe(true);
    if (isActionFailure(result)) {
      expect(result.error.code).toBe('INTERNAL');
    }
  });
});
