'use client';

import { useMemo, useState, type ReactElement } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { Button } from '@atlas/ui';
import { Stack } from '@atlas/ui/layout';

import { useConfirmation } from '../dialogs';
import { EmptyState } from '../feedback';
import { TableError } from '../feedback/errors';
import { useToast } from '../feedback/toast';
import {
  FilterBar,
  SearchFilter,
  SortFilter,
  StatusFilter,
} from '../filters';
import { FormHeader } from '../forms';
import { AdminTable, PaginationControls } from '../tables';
import { useFilters, usePagination } from '../../hooks';
import {
  deleteSkill,
  getSkills,
  isActionSuccess,
  reorderSkill,
} from '../../lib/actions';
import { applyFilters, paginateItems } from '../../lib/validation';
import {
  SKILL_CATEGORIES,
  SKILL_LEVEL_LABELS,
  SKILL_LEVELS,
  type SkillRecord,
} from '../../types/skill';
import type { AdminTableAction, AdminTableColumn, FilterOption } from '../../types';

const CATEGORY_OPTIONS: readonly FilterOption[] = SKILL_CATEGORIES.map(
  (value) => ({
    value,
    label: value,
  }),
);

const LEVEL_OPTIONS: readonly FilterOption[] = SKILL_LEVELS.map((value) => ({
  value,
  label: SKILL_LEVEL_LABELS[value],
}));

const PUBLISHED_OPTIONS: readonly FilterOption[] = [
  { value: 'true', label: 'Published' },
  { value: 'false', label: 'Unpublished' },
];

const FEATURED_OPTIONS: readonly FilterOption[] = [
  { value: 'true', label: 'Featured' },
  { value: 'false', label: 'Standard' },
];

const SORT_OPTIONS: readonly FilterOption[] = [
  { value: 'displayOrder', label: 'Display order' },
  { value: 'name', label: 'Skill' },
  { value: 'category', label: 'Category' },
  { value: 'level', label: 'Level' },
];

function compareSkillOrder(left: SkillRecord, right: SkillRecord): number {
  if (left.displayOrder !== right.displayOrder) {
    return left.displayOrder - right.displayOrder;
  }

  if (left.createdAt !== right.createdAt) {
    return left.createdAt > right.createdAt ? -1 : 1;
  }

  return left.id.localeCompare(right.id);
}

export interface SkillListProps {
  readonly initialSkills: readonly SkillRecord[];
}

export function SkillList({ initialSkills }: SkillListProps): ReactElement {
  const router = useRouter();
  const { showToast } = useToast();
  const { confirm } = useConfirmation();
  const { filters, setSearch, setSortField } = useFilters();

  const [skills, setSkills] = useState<readonly SkillRecord[]>(initialSkills);
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null);
  const [levelFilter, setLevelFilter] = useState<string | null>(null);
  const [publishedFilter, setPublishedFilter] = useState<string | null>(null);
  const [featuredFilter, setFeaturedFilter] = useState<string | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [pendingId, setPendingId] = useState<string | null>(null);

  const searchedSkills = useMemo(
    () =>
      applyFilters(skills, filters, {
        searchableFields: ['name', 'slug'],
      }),
    [skills, filters],
  );

  const filteredSkills = useMemo(() => {
    return searchedSkills.filter((skill) => {
      if (categoryFilter && skill.category !== categoryFilter) {
        return false;
      }

      if (levelFilter && skill.level !== levelFilter) {
        return false;
      }

      if (publishedFilter && String(skill.published) !== publishedFilter) {
        return false;
      }

      if (featuredFilter && String(skill.featured) !== featuredFilter) {
        return false;
      }

      return true;
    });
  }, [
    searchedSkills,
    categoryFilter,
    levelFilter,
    publishedFilter,
    featuredFilter,
  ]);

  const orderedSkills = useMemo(
    () => [...skills].sort(compareSkillOrder),
    [skills],
  );

  const { params, pagination, setPage, setPageSize } = usePagination({
    totalItems: filteredSkills.length,
  });

  const paginatedSkills = useMemo(
    () => paginateItems(filteredSkills, params).items,
    [filteredSkills, params],
  );

  const columns: readonly AdminTableColumn<SkillRecord>[] = [
    {
      id: 'name',
      header: 'Skill',
      sortable: true,
      sortValue: (row) => row.name,
      cell: (row) => row.name,
    },
    {
      id: 'category',
      header: 'Category',
      sortable: true,
      sortValue: (row) => row.category,
      cell: (row) => row.category,
    },
    {
      id: 'level',
      header: 'Level',
      sortable: true,
      sortValue: (row) => row.level,
      cell: (row) => SKILL_LEVEL_LABELS[row.level],
    },
    {
      id: 'featured',
      header: 'Featured',
      sortable: true,
      sortValue: (row) => (row.featured ? 0 : 1),
      cell: (row) => (row.featured ? 'Featured' : 'Standard'),
    },
    {
      id: 'published',
      header: 'Published',
      sortable: true,
      sortValue: (row) => (row.published ? 0 : 1),
      cell: (row) => (row.published ? 'Published' : 'Unpublished'),
    },
    {
      id: 'displayOrder',
      header: 'Order',
      sortable: true,
      sortValue: (row) => row.displayOrder,
      cell: (row) => row.displayOrder,
    },
  ];

  async function reloadSkills(): Promise<boolean> {
    setIsLoading(true);
    setLoadError(null);

    const result = await getSkills({});

    if (!isActionSuccess(result)) {
      setLoadError(result.error.message);
      setIsLoading(false);
      return false;
    }

    setSkills(result.data);
    setIsLoading(false);
    router.refresh();
    return true;
  }

  async function persistOrder(
    record: SkillRecord,
    nextOrder: number,
  ): Promise<SkillRecord | null> {
    const result = await reorderSkill({
      id: record.id,
      displayOrder: nextOrder,
    });

    if (!isActionSuccess(result)) {
      showToast({
        title: result.error.message,
        variant: 'error',
      });
      return null;
    }

    return result.data;
  }

  async function handleMove(
    row: SkillRecord,
    direction: 'up' | 'down',
  ): Promise<void> {
    const index = orderedSkills.findIndex((item) => item.id === row.id);
    const neighborIndex = direction === 'up' ? index - 1 : index + 1;
    const neighbor = orderedSkills[neighborIndex];

    if (index < 0 || !neighbor) {
      return;
    }

    setPendingId(row.id);

    // Swap positions, then assign sequential orders (0..n-1). This resolves
    // duplicate displayOrder values, never produces negatives, and only
    // persists records whose order actually changes.
    const reordered = [...orderedSkills];
    reordered[index] = neighbor;
    reordered[neighborIndex] = row;

    const changes = reordered
      .map((item, position) => ({ item, position }))
      .filter(({ item, position }) => item.displayOrder !== position);

    const updatedById = new Map<string, SkillRecord>();

    for (const { item, position } of changes) {
      const updated = await persistOrder(item, position);

      if (!updated) {
        // Partial persistence: resync with the server's authoritative state.
        if (updatedById.size > 0) {
          await reloadSkills();
        }

        setPendingId(null);
        return;
      }

      updatedById.set(updated.id, updated);
    }

    setSkills((current) =>
      current.map((item) => updatedById.get(item.id) ?? item),
    );
    showToast({
      title: 'Skill order updated',
      variant: 'success',
    });
    setPendingId(null);
    router.refresh();
  }

  async function handleDelete(row: SkillRecord): Promise<void> {
    const confirmed = await confirm({
      title: 'Delete skill',
      description: `Delete "${row.name}"? This action cannot be undone.`,
      confirmLabel: 'Delete',
      intent: 'delete',
    });

    if (!confirmed) {
      return;
    }

    setPendingId(row.id);

    const result = await deleteSkill({ id: row.id });

    if (!isActionSuccess(result)) {
      showToast({
        title: 'Unable to delete skill.',
        variant: 'error',
      });
      setPendingId(null);
      return;
    }

    setSkills((current) => current.filter((item) => item.id !== row.id));
    showToast({
      title: 'Skill deleted successfully.',
      variant: 'success',
    });
    setPendingId(null);
    router.refresh();
  }

  const actions: readonly AdminTableAction<SkillRecord>[] = [
    {
      id: 'edit',
      label: 'Edit',
      onAction: (row) => {
        router.push(`/dashboard/skills/${row.id}`);
      },
    },
    {
      id: 'move-up',
      label: 'Move up',
      onAction: (row) => {
        if (pendingId) {
          return;
        }

        void handleMove(row, 'up');
      },
    },
    {
      id: 'move-down',
      label: 'Move down',
      onAction: (row) => {
        if (pendingId) {
          return;
        }

        void handleMove(row, 'down');
      },
    },
    {
      id: 'delete',
      label: 'Delete',
      destructive: true,
      onAction: (row) => {
        if (pendingId) {
          return;
        }

        void handleDelete(row);
      },
    },
  ];

  return (
    <Stack gap={8}>
      <FormHeader
        actions={
          <Button asChild>
            <Link href="/dashboard/skills/new">Create skill</Link>
          </Button>
        }
        description="Manage skills, categories, proficiency, featured placement, and publication."
        title="Skills"
      />

      {skills.length > 0 ? (
        <FilterBar>
          <SearchFilter
            id="skill-search"
            placeholder="Search name or slug"
            value={filters.search}
            onValueChange={setSearch}
          />
          <StatusFilter
            allOptionLabel="All categories"
            id="skill-category-filter"
            label="Category"
            options={CATEGORY_OPTIONS}
            value={categoryFilter}
            onValueChange={setCategoryFilter}
          />
          <StatusFilter
            allOptionLabel="All levels"
            id="skill-level-filter"
            label="Level"
            options={LEVEL_OPTIONS}
            value={levelFilter}
            onValueChange={setLevelFilter}
          />
          <StatusFilter
            allOptionLabel="All visibility"
            id="skill-published-filter"
            label="Published"
            options={PUBLISHED_OPTIONS}
            value={publishedFilter}
            onValueChange={setPublishedFilter}
          />
          <StatusFilter
            allOptionLabel="All featured"
            id="skill-featured-filter"
            label="Featured"
            options={FEATURED_OPTIONS}
            value={featuredFilter}
            onValueChange={setFeaturedFilter}
          />
          <SortFilter
            id="skill-sort-filter"
            options={SORT_OPTIONS}
            value={filters.sort?.field ?? null}
            onValueChange={setSortField}
          />
        </FilterBar>
      ) : null}

      {loadError ? (
        <TableError
          message={loadError}
          onRetry={() => {
            void reloadSkills();
          }}
        />
      ) : skills.length === 0 && !isLoading ? (
        <EmptyState
          actionLabel="Create your first skill"
          description="Add skills with category, proficiency, and publication controls."
          title="No skills found."
          onAction={() => {
            router.push('/dashboard/skills/new');
          }}
        />
      ) : (
        <AdminTable
          actions={actions}
          caption="Skill records"
          columns={columns}
          emptyDescription="Try adjusting your search or filters."
          emptyTitle="No skills match the current filters"
          loading={isLoading}
          rows={paginatedSkills}
        />
      )}

      {!isLoading && !loadError && filteredSkills.length > 0 ? (
        <PaginationControls
          pagination={pagination}
          onPageChange={setPage}
          onPageSizeChange={setPageSize}
        />
      ) : null}
    </Stack>
  );
}
