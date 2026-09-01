import type { ZodTypeAny, output as ZodOutput } from 'zod';

import type { ActionError, ActionResult } from '../../types/actions';
import { mapZodIssuesToFieldErrors } from '../validation/field-errors';

export function actionSuccess<T>(data: T): ActionResult<T> {
  return { success: true, data };
}

export function actionFailure(error: ActionError): ActionResult<never> {
  return { success: false, error };
}

export function validationFailure(
  message: string,
  fieldErrors: Readonly<Record<string, readonly string[]>>,
): ActionResult<never> {
  return actionFailure({
    code: 'VALIDATION',
    message,
    fieldErrors,
  });
}

export function internalFailure(
  message = 'An unexpected error occurred.',
): ActionResult<never> {
  return actionFailure({
    code: 'INTERNAL',
    message,
  });
}

export function unauthorizedFailure(
  message = 'You are not authorized to perform this action.',
): ActionResult<never> {
  return actionFailure({
    code: 'UNAUTHORIZED',
    message,
  });
}

export function notFoundFailure(
  message = 'The requested resource was not found.',
): ActionResult<never> {
  return actionFailure({
    code: 'NOT_FOUND',
    message,
  });
}

export function createAction<TSchema extends ZodTypeAny, TOutput>(
  schema: TSchema,
  handler: (input: ZodOutput<TSchema>) => Promise<TOutput>,
): (input: unknown) => Promise<ActionResult<TOutput>> {
  return async (input: unknown): Promise<ActionResult<TOutput>> => {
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

export function isActionSuccess<T>(
  result: ActionResult<T>,
): result is { readonly success: true; readonly data: T } {
  return result.success;
}

export function isActionFailure<T>(
  result: ActionResult<T>,
): result is { readonly success: false; readonly error: ActionError } {
  return !result.success;
}
