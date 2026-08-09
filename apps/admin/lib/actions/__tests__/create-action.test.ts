import { describe, expect, it } from 'vitest';
import { z } from 'zod';

import {
  createAction,
  isActionFailure,
  isActionSuccess,
} from '../action-result';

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
