import React, { useState, useMemo } from 'react';
import { cn } from '../../utils/cn';
import { getComparator, stableSort, SortDirection } from '../../utils/sort';
import { EmptyState } from '../../utils/empty-state';
import { Column } from '../../types/table';

interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  loading?: boolean;
  selectable?: boolean;
  onRowSelect?: (selectedRows: T[]) => void;
}

export const DataTable = <T extends { id: number | string }>({  data,
  columns,
  loading,
  selectable,
  onRowSelect,
}: DataTableProps<T>) => {
  const [sortColumn, setSortColumn] = useState<keyof T | string | null>(null);
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');
  const [selectedRows, setSelectedRows] = useState<T[]>([]);

  const handleSort = (columnKey: keyof T | string) => {
    if (sortColumn === columnKey) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortColumn(columnKey);
      setSortDirection('asc');
    }
  };

  const handleSelectRow = (row: T) => {
    if (!selectable) return;

    const isSelected = selectedRows.some((r) => r.id === row.id);
    let newSelectedRows;

    if (isSelected) {
      newSelectedRows = selectedRows.filter((r) => r.id !== row.id);
    } else {
      newSelectedRows = [...selectedRows, row];
    }

    setSelectedRows(newSelectedRows);
    onRowSelect?.(newSelectedRows);
  };

  const handleSelectAll = () => {
    if (selectedRows.length === data.length) {
      setSelectedRows([]);
      onRowSelect?.([]);
    } else {
      setSelectedRows(data);
      onRowSelect?.(data);
    }
  };

  const sortedData = useMemo(() => {
    if (sortColumn) {
      return stableSort(data, getComparator(sortDirection, sortColumn as keyof T));
    }
    return data;
  }, [data, sortColumn, sortDirection]);

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white border border-gray-200 rounded-lg">
        <thead>
          <tr className="bg-gray-50">
            {selectable && (
              <th className="p-3 text-left">
                <input
                  type="checkbox"
                  onChange={handleSelectAll}
                  checked={selectedRows.length === data.length && data.length > 0}
                />
              </th>
            )}
            {columns.map((col) => (
              <th
                key={col.key as string}
                className={cn('p-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider', col.className)}
                style={{ width: col.width }}
              >
                <div className="flex items-center">
                  {col.header}
                  {col.sortable && (
                    <button onClick={() => handleSort(col.key)} className="ml-2">
                      {sortColumn === col.key && (sortDirection === 'asc' ? '🔼' : '🔽')}
                      {sortColumn !== col.key && '↕️'}
                    </button>
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr>
              <td colSpan={columns.length + (selectable ? 1 : 0)} className="p-3 text-center">
                Loading...
              </td>
            </tr>
          ) : sortedData.length === 0 ? (
            <tr>
              <td colSpan={columns.length + (selectable ? 1 : 0)}>
                <EmptyState />
              </td>
            </tr>
          ) : (
            sortedData.map((row) => (
              <tr key={row.id} className="hover:bg-gray-50">
                {selectable && (
                  <td className="p-3">
                    <input
                      type="checkbox"
                      checked={selectedRows.some((r) => r.id === row.id)}
                      onChange={() => handleSelectRow(row)}
                    />
                  </td>
                )}
                {columns.map((col) => (
                  <td key={col.key as string} className={cn('p-3 whitespace-nowrap', col.className)}>
                    {col.accessor ? col.accessor(row) : (row[col.key as keyof T] as React.ReactNode)}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};
