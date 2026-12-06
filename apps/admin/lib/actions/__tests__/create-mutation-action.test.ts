import { beforeEach, describe, expect, it, vi } from 'vitest';
import { z } from 'zod';

const { getServerSession, revalidatePortfolio } = vi.hoisted(() => ({
  getServerSession: vi.fn(),
  revalidatePortfolio: vi.fn(),
}));

vi.mock('../../auth/session', () => ({ getServerSession }));
vi.mock('../../portfolio/revalidate', () => ({ revalidatePortfolio }));

import { isActionSuccess } from '../action-result';
import { createMutationAction } from '../create-action';

const schema = z.object({ name: z.string().min(1) });

beforeEach(() => {
  getServerSession.mockReset().mockResolvedValue({ user: { id: 'admin' } });
  revalidatePortfolio.mockReset().mockResolvedValue(undefined);
});

describe('createMutationAction', () => {
  it('refreshes the portfolio after a successful change', async () => {
    const result = await createMutationAction(schema, async (input) => input)({ name: 'Atlas' });

    expect(isActionSuccess(result)).toBe(true);
    expect(revalidatePortfolio).toHaveBeenCalledTimes(1);
  });

  it('does not refresh when validation fails', async () => {
    await createMutationAction(schema, async (input) => input)({ name: '' });
    expect(revalidatePortfolio).not.toHaveBeenCalled();
  });

  it('does not refresh when the handler throws', async () => {
    await createMutationAction(schema, async () => {
      throw new Error('write failed');
    })({ name: 'Atlas' });
    expect(revalidatePortfolio).not.toHaveBeenCalled();
  });

  it('does not refresh, or write, without a session', async () => {
    getServerSession.mockResolvedValue(null);
    const handler = vi.fn(async (input: { name: string }) => input);
    await createMutationAction(schema, handler)({ name: 'Atlas' });

    expect(handler).not.toHaveBeenCalled();
    expect(revalidatePortfolio).not.toHaveBeenCalled();
  });
});
