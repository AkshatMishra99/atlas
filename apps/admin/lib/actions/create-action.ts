import type { ZodTypeAny, output as ZodOutput } from 'zod';

import type { ActionError, ActionResult } from '../../types/actions';
import { getServerSession } from '../auth/session';
import { revalidatePortfolio } from '../portfolio/revalidate';
import { mapZodIssuesToFieldErrors } from '../validation/field-errors';
import {
  actionFailure,
  actionSuccess,
  internalFailure,
  unauthorizedFailure,
  validationFailure,
} from './action-result';

/*
 * Server-only action factories. Imported only by 'use server' action files;
 * kept apart from action-result.ts, which client components import for isActionSuccess and friends.
 */

/**
 * Server actions are public POST endpoints: the dashboard middleware only
 * checks that a session cookie is present on /dashboard pages. Every action
 * therefore verifies a real admin session itself before doing anything.
 */
export async function hasAdminSession(): Promise<boolean> {
  try {
    return (await getServerSession()) !== null;
  } catch {
    return false;
  }
}

export function createAction<TSchema extends ZodTypeAny, TOutput>(
  schema: TSchema,
  handler: (input: ZodOutput<TSchema>) => Promise<TOutput>,
): (input: unknown) => Promise<ActionResult<TOutput>> {
  return async (input: unknown): Promise<ActionResult<TOutput>> => {
    if (!(await hasAdminSession())) {
      return unauthorizedFailure('Your session has expired. Sign in again to continue.');
    }

    const parsed = schema.safeParse(input);

    if (!parsed.success) {
      return validationFailure('Validation failed.', mapZodIssuesToFieldErrors(parsed.error.issues));
    }

    try {
      const data = await handler(parsed.data);
      return actionSuccess(data);
    } catch (error) {
      if (
        error instanceof Error &&
        'code' in error &&
        typeof error.code === 'string'
      ) {
        const actionError = error as Error & { readonly code: ActionError['code'] };
        return actionFailure({
          code: actionError.code,
          message: actionError.message,
        });
      }

      return internalFailure();
    }
  };
}

/**
 * A createAction for writes to portfolio content: after a successful change it
 * tells the public portfolio to refresh.
 */
export function createMutationAction<TSchema extends ZodTypeAny, TOutput>(
  schema: TSchema,
  handler: (input: ZodOutput<TSchema>) => Promise<TOutput>,
): (input: unknown) => Promise<ActionResult<TOutput>> {
  const action = createAction(schema, handler);

  return async (input: unknown): Promise<ActionResult<TOutput>> => {
    const result = await action(input);

    if (result.success) {
      await revalidatePortfolio();
    }

    return result;
  };
}

