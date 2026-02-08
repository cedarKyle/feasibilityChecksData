import { useMemo, useState } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  flexRender,
  type ColumnDef,
  type SortingState,
} from '@tanstack/react-table';
import type { Check, CheckStatus } from '../types';
import { StatusBadge } from './StatusBadge';
import { EditableCell } from './EditableCell';
import { ProgressBar } from './ProgressBar';
import { FilterBar } from './FilterBar';

interface CheckTableProps {
  checks: Check[];
  onUpdate: (id: string, updates: Partial<Check>) => void;
  onDelete: (id: string) => void;
  onAdd: () => void;
}

export function CheckTable({ checks, onUpdate, onDelete, onAdd }: CheckTableProps) {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<CheckStatus | 'all'>('all');
  const [partyFilter, setPartyFilter] = useState('all');

  const parties = useMemo(() => {
    const set = new Set(checks.map((c) => c.responsibleParty).filter(Boolean));
    return Array.from(set).sort();
  }, [checks]);

  const filteredChecks = useMemo(() => {
    let result = checks;
    if (statusFilter !== 'all') {
      result = result.filter((c) => c.status === statusFilter);
    }
    if (partyFilter !== 'all') {
      result = result.filter((c) => c.responsibleParty === partyFilter);
    }
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (c) =>
          c.task.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q) ||
          c.influences.toLowerCase().includes(q) ||
          c.notes.toLowerCase().includes(q) ||
          c.responsibleParty.toLowerCase().includes(q) ||
          c.regionTags.toLowerCase().includes(q)
      );
    }
    return result;
  }, [checks, statusFilter, partyFilter, search]);

  const columns = useMemo<ColumnDef<Check>[]>(
    () => [
      {
        id: 'index',
        header: '#',
        size: 40,
        cell: ({ row }) => (
          <span className="text-gray-400 text-xs">{row.index + 1}</span>
        ),
        enableSorting: false,
      },
      {
        accessorKey: 'status',
        header: 'Status',
        size: 120,
        cell: ({ row }) => (
          <StatusBadge
            status={row.original.status}
            onChange={(s) => onUpdate(row.original.id, { status: s })}
          />
        ),
      },
      {
        accessorKey: 'task',
        header: 'Task',
        size: 200,
        cell: ({ row }) => (
          <EditableCell
            value={row.original.task}
            onSave={(v) => onUpdate(row.original.id, { task: v })}
          />
        ),
      },
      {
        accessorKey: 'description',
        header: 'Description',
        size: 300,
        cell: ({ row }) => (
          <EditableCell
            value={row.original.description}
            onSave={(v) => onUpdate(row.original.id, { description: v })}
            multiline
          />
        ),
      },
      {
        accessorKey: 'influences',
        header: 'Influences',
        size: 180,
        cell: ({ row }) => (
          <EditableCell
            value={row.original.influences}
            onSave={(v) => onUpdate(row.original.id, { influences: v })}
            multiline
          />
        ),
      },
      {
        accessorKey: 'notes',
        header: 'Notes / Responsible Party',
        size: 300,
        cell: ({ row }) => (
          <EditableCell
            value={row.original.notes}
            onSave={(v) => onUpdate(row.original.id, { notes: v })}
            multiline
          />
        ),
      },
      {
        accessorKey: 'responsibleParty',
        header: 'Owner',
        size: 110,
        cell: ({ row }) => (
          <EditableCell
            value={row.original.responsibleParty}
            onSave={(v) => onUpdate(row.original.id, { responsibleParty: v })}
          />
        ),
      },
      {
        accessorKey: 'regionTags',
        header: 'Region',
        size: 100,
        cell: ({ row }) => (
          <EditableCell
            value={row.original.regionTags}
            onSave={(v) => onUpdate(row.original.id, { regionTags: v })}
          />
        ),
      },
      {
        id: 'actions',
        header: '',
        size: 40,
        cell: ({ row }) => (
          <button
            onClick={() => onDelete(row.original.id)}
            className="text-gray-400 hover:text-red-500 transition-colors"
            title="Delete check"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
              <path
                fillRule="evenodd"
                d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
                clipRule="evenodd"
              />
            </svg>
          </button>
        ),
        enableSorting: false,
      },
    ],
    [onUpdate, onDelete]
  );

  const table = useReactTable({
    data: filteredChecks,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  });

  return (
    <div>
      <ProgressBar checks={checks} />

      <FilterBar
        search={search}
        onSearchChange={setSearch}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        partyFilter={partyFilter}
        onPartyFilterChange={setPartyFilter}
        parties={parties}
      />

      <div className="overflow-x-auto border border-gray-200 rounded-lg">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
            {table.getHeaderGroups().map((hg) => (
              <tr key={hg.id}>
                {hg.headers.map((header) => (
                  <th
                    key={header.id}
                    className="px-3 py-2 font-medium cursor-pointer select-none hover:bg-gray-100"
                    style={{ width: header.getSize() }}
                    onClick={header.column.getToggleSortingHandler()}
                  >
                    <div className="flex items-center gap-1">
                      {flexRender(header.column.columnDef.header, header.getContext())}
                      {{ asc: ' ↑', desc: ' ↓' }[header.column.getIsSorted() as string] ?? ''}
                    </div>
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((row) => (
              <tr key={row.id} className="border-t border-gray-100 hover:bg-blue-50/30">
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} className="px-3 py-2 align-top" style={{ maxWidth: cell.column.getSize() }}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
            {filteredChecks.length === 0 && (
              <tr>
                <td colSpan={columns.length} className="px-3 py-8 text-center text-gray-400">
                  No checks found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <button
        onClick={onAdd}
        className="mt-3 px-4 py-2 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 transition-colors"
      >
        + Add Check
      </button>
    </div>
  );
}
