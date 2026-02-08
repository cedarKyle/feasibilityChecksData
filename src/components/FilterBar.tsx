import type { CheckStatus } from '../types';

interface FilterBarProps {
  search: string;
  onSearchChange: (val: string) => void;
  statusFilter: CheckStatus | 'all';
  onStatusFilterChange: (val: CheckStatus | 'all') => void;
  partyFilter: string;
  onPartyFilterChange: (val: string) => void;
  parties: string[];
}

export function FilterBar({
  search,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  partyFilter,
  onPartyFilterChange,
  parties,
}: FilterBarProps) {
  return (
    <div className="flex flex-wrap gap-3 mb-4">
      <input
        type="text"
        placeholder="Search checks..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        className="px-3 py-1.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 flex-1 min-w-[200px]"
      />
      <select
        value={statusFilter}
        onChange={(e) => onStatusFilterChange(e.target.value as CheckStatus | 'all')}
        className="px-3 py-1.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="all">All Statuses</option>
        <option value="not_started">Not Started</option>
        <option value="in_progress">In Progress</option>
        <option value="complete">Complete</option>
        <option value="blocked">Blocked</option>
      </select>
      <select
        value={partyFilter}
        onChange={(e) => onPartyFilterChange(e.target.value)}
        className="px-3 py-1.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="all">All Parties</option>
        {parties.map((p) => (
          <option key={p} value={p}>
            {p}
          </option>
        ))}
      </select>
    </div>
  );
}
