export type ActionErrorCode =
  | 'VALIDATION'
  | 'UNAUTHORIZED'
  | 'NOT_FOUND'
  | 'CONFLICT'
  | 'INTERNAL';

export interface ActionError {
  readonly code: ActionErrorCode;
  readonly message: string;
  readonly fieldErrors?: Readonly<Record<string, readonly string[]>>;
}

export type ActionResult<T> =
  | { readonly success: true; readonly data: T }
  | { readonly success: false; readonly error: ActionError };

export interface ActionState<T> {
  readonly result: ActionResult<T> | null;
  readonly submittedAt: number | null;
}
