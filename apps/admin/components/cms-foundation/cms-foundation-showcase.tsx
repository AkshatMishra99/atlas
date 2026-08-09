'use client';

import { useMemo, useState, type FormEvent, type ReactElement } from 'react';

import { Button } from '@atlas/ui';
import { Stack } from '@atlas/ui/layout';

import {
  CheckboxField,
  DateField,
  FormActions,
  FormHeader,
  FormSection,
  ImagePickerField,
  SelectField,
  SlugField,
  SwitchField,
  TextField,
  TextareaField,
} from '../forms';
import {
  FilterBar,
  SearchFilter,
  SortFilter,
  StatusFilter,
} from '../filters';
import { useConfirmation } from '../dialogs';
import {
  showToastFromResult,
  useToast,
} from '../feedback/toast';
import { LoadingButton } from '../loading';
import { useFilters, usePagination } from '../../hooks';
import {
  deleteDemoItem,
  isActionSuccess,
  sendDemoNotification,
  submitDemoForm,
} from '../../lib/actions';
import { applyFilters, getFirstFieldError, paginateItems } from '../../lib/validation';
import {
  demoContentRecords,
  demoSortOptions,
  demoStatusOptions,
  type DemoContentRecord,
} from '../../lib/cms-foundation/demo-content';
import { AdminTable, PaginationControls } from '../tables';
import type { AdminTableColumn, AdminTableSort } from '../../types';

export function CmsFoundationShowcase(): ReactElement {
  const { showToast } = useToast();
  const { confirm } = useConfirmation();
  const {
    filters,
    setSearch,
    setStatus,
    setSortField,
  } = useFilters();

  const [records, setRecords] = useState<readonly DemoContentRecord[]>(
    demoContentRecords,
  );
  const [tableSort, setTableSort] = useState<AdminTableSort | null>(null);
  const [isTableLoading, setIsTableLoading] = useState(false);

  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [description, setDescription] = useState('');
  const [published, setPublished] = useState(false);
  const [category, setCategory] = useState('');
  const [effectiveDate, setEffectiveDate] = useState('');
  const [notifySubscribers, setNotifySubscribers] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<
    Readonly<Record<string, readonly string[]>>
  >({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const filteredRecords = useMemo(
    () =>
      applyFilters(records, filters, {
        searchableFields: ['title', 'slug'],
        statusField: 'status',
        dateField: 'updatedAt',
      }),
    [filters, records],
  );

  const { params, pagination, setPage, setPageSize } = usePagination({
    totalItems: filteredRecords.length,
  });

  const paginatedRecords = useMemo(
    () => paginateItems(filteredRecords, params).items,
    [filteredRecords, params],
  );

  const columns: readonly AdminTableColumn<DemoContentRecord>[] = [
    {
      id: 'title',
      header: 'Title',
      sortable: true,
      sortValue: (row) => row.title,
      cell: (row) => row.title,
    },
    {
      id: 'slug',
      header: 'Slug',
      sortable: true,
      sortValue: (row) => row.slug,
      cell: (row) => (
        <span className="font-mono text-xs text-text-secondary">{row.slug}</span>
      ),
    },
    {
      id: 'status',
      header: 'Status',
      sortable: true,
      sortValue: (row) => row.status,
      cell: (row) => row.status,
    },
    {
      id: 'updatedAt',
      header: 'Updated',
      sortable: true,
      sortValue: (row) => row.updatedAt,
      cell: (row) => row.updatedAt,
    },
  ];

  async function handleDelete(row: DemoContentRecord): Promise<void> {
    const confirmed = await confirm({
      title: 'Delete record',
      description: `Delete "${row.title}"? This action cannot be undone.`,
      confirmLabel: 'Delete',
      intent: 'delete',
    });

    if (!confirmed) {
      return;
    }

    const result = await deleteDemoItem({
      id: row.id,
      label: row.title,
    });

    showToastFromResult(showToast, {
      success: isActionSuccess(result),
      successMessage: `"${row.title}" deleted.`,
      errorMessage: result.success ? '' : result.error.message,
    });

    if (isActionSuccess(result)) {
      setRecords((current) => current.filter((record) => record.id !== row.id));
    }
  }

  async function handleFormSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    setIsSubmitting(true);
    setFieldErrors({});

    const result = await submitDemoForm({
      title,
      slug,
      description: description.length > 0 ? description : undefined,
      published,
    });

    if (!isActionSuccess(result)) {
      setFieldErrors(result.error.fieldErrors ?? {});
      showToast({
        title: result.error.message,
        variant: 'error',
      });
      setIsSubmitting(false);
      return;
    }

    showToast({
      title: 'Demo form submitted',
      description: `"${result.data.title}" validated successfully.`,
      variant: 'success',
    });
    setIsSubmitting(false);
  }

  async function handleSendNotification(variant: 'success' | 'error' | 'warning' | 'info'): Promise<void> {
    const result = await sendDemoNotification({
      message: `Sample ${variant} notification`,
      variant,
    });

    if (isActionSuccess(result)) {
      showToast({
        title: result.data.message,
        variant: result.data.variant,
      });
    }
  }

  return (
    <Stack gap={8}>
      <FormHeader
        description="Reusable admin framework primitives demonstrated with mock data. No database queries or module-specific CRUD are implemented in this milestone."
        title="CMS Foundation"
      />

      <section aria-labelledby="table-showcase-heading">
        <Stack gap={4}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2
              className="text-xl font-semibold text-text-primary"
              id="table-showcase-heading"
            >
              Data table, filters, and pagination
            </h2>
            <InlineActions
              onRefresh={() => {
                setIsTableLoading(true);
                window.setTimeout(() => {
                  setIsTableLoading(false);
                  showToast({
                    title: 'Table refreshed',
                    variant: 'info',
                  });
                }, 800);
              }}
              onToast={handleSendNotification}
            />
          </div>

          <FilterBar>
            <SearchFilter value={filters.search} onValueChange={setSearch} />
            <StatusFilter
              options={demoStatusOptions}
              value={filters.status}
              onValueChange={setStatus}
            />
            <SortFilter
              options={demoSortOptions}
              value={filters.sort?.field ?? null}
              onValueChange={setSortField}
            />
          </FilterBar>

          <AdminTable
            actions={[
              {
                id: 'delete',
                label: 'Delete',
                destructive: true,
                onAction: (row) => {
                  void handleDelete(row);
                },
              },
            ]}
            caption="Demo content records"
            columns={columns}
            loading={isTableLoading}
            rows={paginatedRecords}
            sort={tableSort}
            onSortChange={setTableSort}
          />

          <PaginationControls
            pagination={pagination}
            onPageChange={setPage}
            onPageSizeChange={setPageSize}
          />
        </Stack>
      </section>

      <form aria-labelledby="form-showcase-heading" onSubmit={handleFormSubmit}>
        <Stack gap={6}>
          <h2
            className="text-xl font-semibold text-text-primary"
            id="form-showcase-heading"
          >
            Form architecture
          </h2>

          <FormSection
            description="Standard field components future modules will compose."
            title="Content details"
          >
            <Stack gap={4}>
              <TextField
                id="demo-title"
                label="Title"
                required
                value={title}
                {...(getFirstFieldError(fieldErrors, 'title')
                  ? { error: getFirstFieldError(fieldErrors, 'title') }
                  : {})}
                onChange={(event) => {
                  setTitle(event.target.value);
                }}
              />
              <SlugField
                id="demo-slug"
                sourceValue={title}
                value={slug}
                {...(getFirstFieldError(fieldErrors, 'slug')
                  ? { error: getFirstFieldError(fieldErrors, 'slug') }
                  : {})}
                onValueChange={setSlug}
              />
              <TextareaField
                description="Optional summary for the record."
                id="demo-description"
                label="Description"
                value={description}
                {...(getFirstFieldError(fieldErrors, 'description')
                  ? { error: getFirstFieldError(fieldErrors, 'description') }
                  : {})}
                onChange={(event) => {
                  setDescription(event.target.value);
                }}
              />
              <SelectField
                id="demo-category"
                label="Category"
                options={[
                  { value: 'guide', label: 'Guide' },
                  { value: 'reference', label: 'Reference' },
                ]}
                placeholder="Select a category"
                value={category}
                onChange={(event) => {
                  setCategory(event.target.value);
                }}
              />
              <DateField
                id="demo-effective-date"
                label="Effective date"
                value={effectiveDate}
                onChange={(event) => {
                  setEffectiveDate(event.target.value);
                }}
              />
              <SwitchField
                checked={published}
                description="Published records appear in downstream modules."
                id="demo-published"
                label="Published"
                onCheckedChange={setPublished}
              />
              <CheckboxField
                checked={notifySubscribers}
                description="Send a notification when this record changes."
                id="demo-notify"
                label="Notify subscribers"
                onChange={(event) => {
                  setNotifySubscribers(event.target.checked);
                }}
              />
              <ImagePickerField id="demo-image" label="Cover image" />
            </Stack>
          </FormSection>

          <FormActions>
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                setTitle('');
                setSlug('');
                setDescription('');
                setPublished(false);
                setCategory('');
                setEffectiveDate('');
                setNotifySubscribers(false);
                setFieldErrors({});
              }}
            >
              Reset
            </Button>
            <LoadingButton loading={isSubmitting} type="submit">
              Validate form
            </LoadingButton>
          </FormActions>
        </Stack>
      </form>
    </Stack>
  );
}

interface InlineActionsProps {
  readonly onRefresh: () => void;
  readonly onToast: (variant: 'success' | 'error' | 'warning' | 'info') => Promise<void>;
}

function InlineActions({
  onRefresh,
  onToast,
}: InlineActionsProps): ReactElement {
  return (
    <div className="flex flex-wrap gap-2">
      <Button size="sm" type="button" variant="secondary" onClick={onRefresh}>
        Simulate loading
      </Button>
      <Button
        size="sm"
        type="button"
        variant="secondary"
        onClick={() => {
          void onToast('success');
        }}
      >
        Success toast
      </Button>
      <Button
        size="sm"
        type="button"
        variant="secondary"
        onClick={() => {
          void onToast('error');
        }}
      >
        Error toast
      </Button>
    </div>
  );
}
