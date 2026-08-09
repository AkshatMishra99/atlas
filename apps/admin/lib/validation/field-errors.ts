import type { ZodIssue } from 'zod';

export function mapZodIssuesToFieldErrors(
  issues: readonly ZodIssue[],
): Readonly<Record<string, readonly string[]>> {
  const fieldErrors: Record<string, string[]> = {};

  for (const issue of issues) {
    const path =
      issue.path.length > 0 ? issue.path.map(String).join('.') : '_root';

    const existing = fieldErrors[path] ?? [];
    fieldErrors[path] = [...existing, issue.message];
  }

  return fieldErrors;
}

export function getFirstFieldError(
  fieldErrors: Readonly<Record<string, readonly string[]>> | undefined,
  fieldName: string,
): string | undefined {
  return fieldErrors?.[fieldName]?.[0];
}
