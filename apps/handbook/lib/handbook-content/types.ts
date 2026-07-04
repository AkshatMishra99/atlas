export interface HandbookNavEntry {
  readonly id: string;
  readonly title: string;
  readonly href: string;
  readonly description?: string;
  readonly children?: readonly HandbookNavEntry[];
}

export interface HandbookContentRegistry {
  readonly sections: readonly HandbookNavEntry[];
}
