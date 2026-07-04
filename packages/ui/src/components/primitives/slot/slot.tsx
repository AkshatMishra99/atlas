import {
  cloneElement,
  isValidElement,
  type HTMLAttributes,
  type ReactElement,
  type ReactNode,
  type Ref,
} from 'react';

import { cn } from '../../../lib/cn';

export interface SlotProps extends HTMLAttributes<HTMLElement> {
  readonly children?: ReactNode;
}

function mergeRefs<T>(
  ...refs: ReadonlyArray<Ref<T> | null | undefined>
): Ref<T> | undefined {
  const definedRefs = refs.filter((ref) => ref != null);

  if (definedRefs.length === 0) {
    return undefined;
  }

  return (value) => {
    for (const ref of definedRefs) {
      if (typeof ref === 'function') {
        ref(value);
      } else if (ref != null) {
        ref.current = value;
      }
    }
  };
}

export function Slot({ children, ...slotProps }: SlotProps): ReactElement {
  if (!isValidElement(children)) {
    throw new Error('Slot expects a single valid React element as a child.');
  }

  const child = children as ReactElement<{
    readonly className?: string;
    readonly ref?: Ref<HTMLElement> | null;
  }>;

  const { ref: slotRef, className, ...restSlotProps } = slotProps as SlotProps & {
    readonly ref?: Ref<HTMLElement> | null;
  };

  const mergedRef = mergeRefs(slotRef, child.props.ref);
  const mergedProps = {
    ...restSlotProps,
    ...child.props,
    className: cn(className, child.props.className),
    ...(mergedRef ? { ref: mergedRef } : {}),
  };

  return cloneElement(child, mergedProps);
}
