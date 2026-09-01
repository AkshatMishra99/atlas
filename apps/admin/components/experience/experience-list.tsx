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
  deleteExperience,
  getExperiences,
  isActionSuccess,
  updateExperience,
} from '../../lib/actions';
import { applyFilters, paginateItems } from '../../lib/validation';
import type { ExperienceRecord } from '../../types/experience';
import type { AdminTableAction, AdminTableColumn, FilterOption } from '../../types';

const STATUS_OPTIONS: readonly FilterOption[] = [
  { value: 'true', label: 'Current' },
  { value: 'false', label: 'Past' },
];

const SORT_OPTIONS: readonly FilterOption[] = [
  { value: 'displayOrder', label: 'Display order' },
  { value: 'company', label: 'Company' },
  { value: 'role', label: 'Role' },
  { value: 'startDate', label: 'Start date' },
];

function compareExperienceOrder(
  left: ExperienceRecord,
  right: ExperienceRecord,
): number {
  if (left.displayOrder !== right.displayOrder) {
    return left.displayOrder - right.displayOrder;
  }

  if (left.startDate !== right.startDate) {
    return left.startDate < right.startDate ? -1 : 1;
  }

  return left.id.localeCompare(right.id);
}

function formatDisplayDate(value: string | null, current: boolean): string {
  if (current || value === null) {
    return 'Present';
  }

  return new Intl.DateTimeFormat(undefined, {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${value}T00:00:00.000Z`));
}

function toUpdatePayload(
  record: ExperienceRecord,
  displayOrder: number,
) {
  return {
    id: record.id,
    company: record.company,
    role: record.role,
    location: record.location,
    employmentType: record.employmentType,
    companyLogo: record.companyLogo,
    technologies: [...record.technologies],
    startDate: record.startDate,
    endDate: record.current ? '' : (record.endDate ?? ''),
    current: record.current,
    summary: record.summary,
    displayOrder,
  };
}

export interface ExperienceListProps {
  readonly initialExperiences: readonly ExperienceRecord[];
}

export function ExperienceList({
  initialExperiences,
}: ExperienceListProps): ReactElement {
  const router = useRouter();
  const { showToast } = useToast();
  const { confirm } = useConfirmation();
  const { filters, setSearch, setStatus, setSortField } = useFilters();

  const [experiences, setExperiences] =
    useState<readonly ExperienceRecord[]>(initialExperiences);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [pendingId, setPendingId] = useState<string | null>(null);

  const filteredExperiences = useMemo(
    () =>
      applyFilters(experiences, filters, {
        searchableFields: ['company', 'role', 'location'],
        statusField: 'current',
      }),
    [experiences, filters],
  );

  const orderedExperiences = useMemo(
    () => [...experiences].sort(compareExperienceOrder),
    [experiences],
  );

  const { params, pagination, setPage, setPageSize } = usePagination({
    totalItems: filteredExperiences.length,
  });

  const paginatedExperiences = useMemo(
    () => paginateItems(filteredExperiences, params).items,
    [filteredExperiences, params],
  );

  const columns: readonly AdminTableColumn<ExperienceRecord>[] = [
    {
      id: 'company',
      header: 'Company',
      sortable: true,
      sortValue: (row) => row.company,
      cell: (row) => row.company,
    },
    {
      id: 'role',
      header: 'Role',
      sortable: true,
      sortValue: (row) => row.role,
      cell: (row) => row.role,
    },
    {
      id: 'startDate',
      header: 'Start date',
      sortable: true,
      sortValue: (row) => row.startDate,
      cell: (row) => formatDisplayDate(row.startDate, false),
    },
    {
      id: 'endDate',
      header: 'End date',
      sortable: true,
      sortValue: (row) => row.endDate ?? (row.current ? '9999-12-31' : ''),
      cell: (row) => formatDisplayDate(row.endDate, row.current),
    },
    {
      id: 'current',
      header: 'Current',
      sortable: true,
      sortValue: (row) => (row.current ? 0 : 1),
      cell: (row) => (row.current ? 'Present' : 'Past'),
    },
    {
      id: 'location',
      header: 'Location',
      sortable: true,
      sortValue: (row) => row.location ?? '',
      cell: (row) => row.location ?? '—',
    },
    {
      id: 'displayOrder',
      header: 'Order',
      sortable: true,
      sortValue: (row) => row.displayOrder,
      cell: (row) => row.displayOrder,
    },
  ];

  async function reloadExperiences(): Promise<boolean> {
    setIsLoading(true);
    setLoadError(null);

    const result = await getExperiences({});

    if (!isActionSuccess(result)) {
      setLoadError(result.error.message);
      setIsLoading(false);
      return false;
    }

    setExperiences(result.data);
    setIsLoading(false);
    router.refresh();
    return true;
  }

  async function persistOrder(
    record: ExperienceRecord,
    nextOrder: number,
  ): Promise<ExperienceRecord | null> {
    const result = await updateExperience(toUpdatePayload(record, nextOrder));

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
    row: ExperienceRecord,
    direction: 'up' | 'down',
  ): Promise<void> {
    const index = orderedExperiences.findIndex((item) => item.id === row.id);
    const neighborIndex = direction === 'up' ? index - 1 : index + 1;
    const neighbor = orderedExperiences[neighborIndex];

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
        setExperiences((current) =>
          current.map((item) => (item.id === updated.id ? updated : item)),
        );
        showToast({
          title: 'Experience order updated',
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
      await reloadExperiences();
      setPendingId(null);
      return;
    }

    setExperiences((current) =>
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
      title: 'Experience order updated',
      variant: 'success',
    });
    setPendingId(null);
    router.refresh();
  }

  async function handleDelete(row: ExperienceRecord): Promise<void> {
    const confirmed = await confirm({
      title: 'Delete experience',
      description: `Delete "${row.role} at ${row.company}"? This action cannot be undone.`,
      confirmLabel: 'Delete',
      intent: 'delete',
    });

    if (!confirmed) {
      return;
    }

    setPendingId(row.id);

    const result = await deleteExperience({ id: row.id });

    if (!isActionSuccess(result)) {
      showToast({
        title: result.error.message,
        variant: 'error',
      });
      setPendingId(null);
      return;
    }

    setExperiences((current) =>
      current.filter((item) => item.id !== row.id),
    );
    showToast({
      title: 'Experience deleted',
      description: `${row.role} at ${row.company} has been removed.`,
      variant: 'success',
    });
    setPendingId(null);
    router.refresh();
  }

  const actions: readonly AdminTableAction<ExperienceRecord>[] = [
    {
      id: 'edit',
      label: 'Edit',
      onAction: (row) => {
        router.push(`/dashboard/experience/${row.id}`);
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
    experiences.length === 0
      ? 'No experience records'
      : 'No matching experience';
  const emptyDescription =
    experiences.length === 0
      ? 'Create the first professional experience entry to begin managing the career timeline.'
      : 'Try adjusting your search or filters.';

  return (
    <Stack gap={8}>
      <FormHeader
        actions={
          <Button asChild>
            <Link href="/dashboard/experience/new">Create experience</Link>
          </Button>
        }
        description="Manage professional experience entries. Display order controls the career timeline sequence."
        title="Experience"
      />

      <FilterBar>
        <SearchFilter
          id="experience-search"
          placeholder="Search company, role, or location"
          value={filters.search}
          onValueChange={setSearch}
        />
        <StatusFilter
          id="experience-status-filter"
          label="Current status"
          options={STATUS_OPTIONS}
          value={filters.status}
          onValueChange={setStatus}
        />
        <SortFilter
          id="experience-sort-filter"
          options={SORT_OPTIONS}
          value={filters.sort?.field ?? null}
          onValueChange={setSortField}
        />
      </FilterBar>

      {loadError ? (
        <TableError
          message={loadError}
          onRetry={() => {
            void reloadExperiences();
          }}
        />
      ) : (
        <AdminTable
          actions={actions}
          caption="Professional experience records"
          columns={columns}
          emptyDescription={emptyDescription}
          emptyTitle={emptyTitle}
          loading={isLoading}
          rows={paginatedExperiences}
        />
      )}

      {!isLoading && !loadError && filteredExperiences.length > 0 ? (
        <PaginationControls
          pagination={pagination}
          onPageChange={setPage}
          onPageSizeChange={setPageSize}
        />
      ) : null}
    </Stack>
  );
}
