"use client";

import { useEffect, useMemo, useState } from "react";
import {
  type ColumnDef,
  type ColumnFiltersState,
  type RowSelectionState,
  type SortingState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useTranslation } from "@/i18n";

type DataTableProps<TData, TValue> = {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  // Optional: shows a search box that filters on every column.
  searchPlaceholder?: string;
  // Optional: extra content shown opposite the search box (e.g. a "Create" button).
  toolbar?: React.ReactNode;
  pageSize?: number;
  // Shows "Loading..." instead of "No results." while data is being fetched.
  loading?: boolean;
  // Adds a checkbox column so several rows can be selected at once.
  selectable?: boolean;
  // Called with the selected rows whenever the selection changes.
  onSelectionChange?: (rows: TData[]) => void;
  // A stable id per row (e.g. the user id), so the selection stays on the
  // right rows after sorting, searching, adding or deleting.
  getRowId?: (row: TData) => string;
};

// Reusable shadcn data table: sorting, search and pagination.
export function DataTable<TData, TValue>({
  columns,
  data,
  searchPlaceholder,
  toolbar,
  pageSize = 10,
  loading = false,
  selectable = false,
  onSelectionChange,
  getRowId,
}: DataTableProps<TData, TValue>) {
  const t = useTranslation();
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [globalFilter, setGlobalFilter] = useState("");
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});

  // Checkbox column added in front of the other columns.
  const allColumns = useMemo<ColumnDef<TData, TValue>[]>(() => {
    if (!selectable) return columns;
    const selectColumn: ColumnDef<TData, TValue> = {
      id: "select",
      header: ({ table }) => (
        <Checkbox
          checked={table.getIsAllPageRowsSelected()}
          indeterminate={table.getIsSomePageRowsSelected()}
          onCheckedChange={(checked) =>
            table.toggleAllPageRowsSelected(Boolean(checked))
          }
          aria-label={t.table.selectAll}
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(checked) => row.toggleSelected(Boolean(checked))}
          aria-label={t.table.selectRow}
        />
      ),
      enableSorting: false,
      enableGlobalFilter: false,
    };
    return [selectColumn, ...columns];
  }, [columns, selectable, t]);

  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    data,
    columns: allColumns,
    getRowId,
    enableRowSelection: selectable,
    state: { sorting, columnFilters, globalFilter, rowSelection },
    onRowSelectionChange: setRowSelection,
    initialState: { pagination: { pageSize } },
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    // Keep the current page when rows are added, edited or deleted.
    autoResetPageIndex: false,
  });

  const { pageIndex } = table.getState().pagination;
  const selectedRows = table.getSelectedRowModel().rows;

  // Forget ticks of rows that were removed (e.g. after deleting them),
  // so a new row with the same id doesn't start ticked.
  const [prevData, setPrevData] = useState(data);
  if (data !== prevData) {
    setPrevData(data);
    if (getRowId) {
      const ids = new Set(data.map(getRowId));
      const kept = Object.fromEntries(
        Object.entries(rowSelection).filter(([id]) => ids.has(id)),
      );
      if (Object.keys(kept).length !== Object.keys(rowSelection).length) {
        setRowSelection(kept);
      }
    }
  }

  // Tell the page which rows are selected.
  useEffect(() => {
    onSelectionChange?.(selectedRows.map((row) => row.original));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rowSelection, data]);

  return (
    <div className="space-y-4">
      {(searchPlaceholder || toolbar) && (
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          {searchPlaceholder ? (
            <Input
              placeholder={searchPlaceholder}
              value={globalFilter}
              onChange={(event) => setGlobalFilter(event.target.value)}
              className="sm:max-w-sm"
            />
          ) : (
            <span />
          )}
          {toolbar}
        </div>
      )}

      <div className="overflow-hidden rounded-xl border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() ? "selected" : undefined}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={allColumns.length}
                  className="h-24 text-center text-muted-foreground"
                >
                  {loading ? t.table.loading : t.table.noResults}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <div className="flex items-center justify-between gap-2">
        <p className="text-sm text-muted-foreground">
          {selectable && (
            <>
              {t.table.selectedRows(
                selectedRows.length,
                table.getFilteredRowModel().rows.length,
              )}
              <span className="mx-2">·</span>
            </>
          )}
          {t.table.page} {pageIndex + 1} {t.table.of}{" "}
          {Math.max(table.getPageCount(), 1)}
        </p>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            {t.table.previous}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            {t.table.next}
          </Button>
        </div>
      </div>
    </div>
  );
}
