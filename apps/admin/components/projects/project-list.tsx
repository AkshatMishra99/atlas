'use client';

import { useMemo, useState, type ReactElement } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { Button } from '@atlas/ui';
import { Stack } from '@atlas/ui/layout';

import { useConfirmation } from '../dialogs';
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
  deleteProject,
  getProjects,
  isActionSuccess,
  updateProject,
} from '../../lib/actions';
import { applyFilters, paginateItems } from '../../lib/validation';
import type { ProjectRecord } from '../../types/project';
import type { AdminTableAction, AdminTableColumn, FilterOption } from '../../types';

const STATUS_OPTIONS: readonly FilterOption[] = [
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
  { value: 'archived', label: 'Archived' },
];

const SORT_OPTIONS: readonly FilterOption[] = [
  { value: 'displayOrder', label: 'Display order' },
  { value: 'title', label: 'Title' },
  { value: 'status', label: 'Status' },
  { value: 'featured', label: 'Featured' },
];

const STATUS_LABELS: Record<ProjectRecord['status'], string> = {
  active: 'Active',
  completed: 'Completed',
  archived: 'Archived',
};

function compareProjectOrder(
  left: ProjectRecord,
  right: ProjectRecord,
): number {
  if (left.displayOrder !== right.displayOrder) {
    return left.displayOrder - right.displayOrder;
  }

  if (left.title !== right.title) {
    return left.title.localeCompare(right.title);
  }

  return left.id.localeCompare(right.id);
}

function toUpdatePayload(record: ProjectRecord, displayOrder: number) {
  return {
    id: record.id,
    title: record.title,
    slug: record.slug,
    description: record.description,
    problem: record.problem,
    solution: record.solution,
    businessImpact: record.businessImpact,
    architecture: record.architecture,
    role: record.role,
    teamSize: record.teamSize,
    duration: record.duration,
    repositoryUrl: record.repositoryUrl,
    demoUrl: record.demoUrl,
    thumbnail: record.thumbnail,
    techStack: [...record.techStack],
    status: record.status,
    featured: record.featured,
    featuredOrder: record.featured ? (record.featuredOrder ?? '') : '',
    published: record.published,
    displayOrder,
  };
}

export interface ProjectListProps {
  readonly initialProjects: readonly ProjectRecord[];
}

export function ProjectList({
  initialProjects,
}: ProjectListProps): ReactElement {
  const router = useRouter();
  const { showToast } = useToast();
  const { confirm } = useConfirmation();
  const { filters, setSearch, setStatus, setSortField } = useFilters();

  const [projects, setProjects] =
    useState<readonly ProjectRecord[]>(initialProjects);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [pendingId, setPendingId] = useState<string | null>(null);

  const filteredProjects = useMemo(
    () =>
      applyFilters(projects, filters, {
        searchableFields: ['title', 'slug', 'description', 'role'],
        statusField: 'status',
      }),
    [projects, filters],
  );

  const orderedProjects = useMemo(
    () => [...projects].sort(compareProjectOrder),
    [projects],
  );

  const { params, pagination, setPage, setPageSize } = usePagination({
    totalItems: filteredProjects.length,
  });

  const paginatedProjects = useMemo(
    () => paginateItems(filteredProjects, params).items,
    [filteredProjects, params],
  );

  const columns: readonly AdminTableColumn<ProjectRecord>[] = [
    {
      id: 'title',
      header: 'Title',
      sortable: true,
      sortValue: (row) => row.title,
      cell: (row) => row.title,
    },
    {
      id: 'status',
      header: 'Status',
      sortable: true,
      sortValue: (row) => row.status,
      cell: (row) => STATUS_LABELS[row.status],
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
      cell: (row) => (row.published ? 'Published' : 'Draft'),
    },
    {
      id: 'role',
      header: 'Role',
      sortable: true,
      sortValue: (row) => row.role ?? '',
      cell: (row) => row.role ?? '—',
    },
    {
      id: 'displayOrder',
      header: 'Order',
      sortable: true,
      sortValue: (row) => row.displayOrder,
      cell: (row) => row.displayOrder,
    },
  ];

  async function reloadProjects(): Promise<boolean> {
    setIsLoading(true);
    setLoadError(null);

    const result = await getProjects({});

    if (!isActionSuccess(result)) {
      setLoadError(result.error.message);
      setIsLoading(false);
      return false;
    }

    setProjects(result.data);
    setIsLoading(false);
    router.refresh();
    return true;
  }

  async function persistOrder(
    record: ProjectRecord,
    nextOrder: number,
  ): Promise<ProjectRecord | null> {
    const result = await updateProject(toUpdatePayload(record, nextOrder));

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
    row: ProjectRecord,
    direction: 'up' | 'down',
  ): Promise<void> {
    const index = orderedProjects.findIndex((item) => item.id === row.id);
    const neighborIndex = direction === 'up' ? index - 1 : index + 1;
    const neighbor = orderedProjects[neighborIndex];

    if (index < 0 || !neighbor) {
      return;
    }

    setPendingId(row.id);

    if (row.displayOrder === neighbor.displayOrder) {
      const bumpedOrder =
        direction === 'up'
          ? Math.max(0, row.displayOrder - 1)
          : row.displayOrder + 1;
      const updated = await persistOrder(row, bumpedOrder);

      if (updated) {
        setProjects((current) =>
          current.map((item) => (item.id === updated.id ? updated : item)),
        );
        showToast({
          title: 'Project order updated',
          variant: 'success',
        });
        router.refresh();
      }

      setPendingId(null);
      return;
    }

    const updatedRow = await persistOrder(row, neighbor.displayOrder);

    if (!updatedRow) {
      setPendingId(null);
      return;
    }

    const updatedNeighbor = await persistOrder(neighbor, row.displayOrder);

    if (!updatedNeighbor) {
      await reloadProjects();
      setPendingId(null);
      return;
    }

    setProjects((current) =>
      current.map((item) => {
        if (item.id === updatedRow.id) {
          return updatedRow;
        }

        if (item.id === updatedNeighbor.id) {
          return updatedNeighbor;
        }

        return item;
      }),
    );
    showToast({
      title: 'Project order updated',
      variant: 'success',
    });
    setPendingId(null);
    router.refresh();
  }

  async function handleDelete(row: ProjectRecord): Promise<void> {
    const confirmed = await confirm({
      title: 'Delete project',
      description: `Delete "${row.title}"? This action cannot be undone.`,
      confirmLabel: 'Delete',
      intent: 'delete',
    });

    if (!confirmed) {
      return;
    }

    setPendingId(row.id);

    const result = await deleteProject({ id: row.id });

    if (!isActionSuccess(result)) {
      showToast({
        title: result.error.message,
        variant: 'error',
      });
      setPendingId(null);
      return;
    }

    setProjects((current) => current.filter((item) => item.id !== row.id));
    showToast({
      title: 'Project deleted',
      description: `${row.title} has been removed.`,
      variant: 'success',
    });
    setPendingId(null);
    router.refresh();
  }

  const actions: readonly AdminTableAction<ProjectRecord>[] = [
    {
      id: 'edit',
      label: 'Edit',
      onAction: (row) => {
        router.push(`/dashboard/projects/${row.id}`);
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

  const emptyTitle =
    projects.length === 0 ? 'No project records' : 'No matching projects';
  const emptyDescription =
    projects.length === 0
      ? 'Create the first portfolio project to begin managing recruiter-facing work.'
      : 'Try adjusting your search or filters.';

  return (
    <Stack gap={8}>
      <FormHeader
        actions={
          <Button asChild>
            <Link href="/dashboard/projects/new">Create project</Link>
          </Button>
        }
        description="Manage portfolio projects. Display order controls the public project sequence."
        title="Projects"
      />

      <FilterBar>
        <SearchFilter
          id="project-search"
          placeholder="Search title, slug, or role"
          value={filters.search}
          onValueChange={setSearch}
        />
        <StatusFilter
          id="project-status-filter"
          label="Status"
          options={STATUS_OPTIONS}
          value={filters.status}
          onValueChange={setStatus}
        />
        <SortFilter
          id="project-sort-filter"
          options={SORT_OPTIONS}
          value={filters.sort?.field ?? null}
          onValueChange={setSortField}
        />
      </FilterBar>

      {loadError ? (
        <TableError
          message={loadError}
          onRetry={() => {
            void reloadProjects();
          }}
        />
      ) : (
        <AdminTable
          actions={actions}
          caption="Portfolio project records"
          columns={columns}
          emptyDescription={emptyDescription}
          emptyTitle={emptyTitle}
          loading={isLoading}
          rows={paginatedProjects}
        />
      )}

      {!isLoading && !loadError && filteredProjects.length > 0 ? (
        <PaginationControls
          pagination={pagination}
          onPageChange={setPage}
          onPageSizeChange={setPageSize}
        />
      ) : null}
    </Stack>
  );
}
