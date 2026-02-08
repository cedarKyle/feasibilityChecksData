import type { CheckStatus } from '../types';

const STATUS_CONFIG: Record<CheckStatus, { label: string; className: string }> = {
  not_started: { label: 'Not Started', className: 'bg-gray-100 text-gray-700' },
  in_progress: { label: 'In Progress', className: 'bg-blue-100 text-blue-700' },
  complete: { label: 'Complete', className: 'bg-green-100 text-green-700' },
  blocked: { label: 'Blocked', className: 'bg-red-100 text-red-700' },
};

interface StatusBadgeProps {
  status: CheckStatus;
  onChange?: (status: CheckStatus) => void;
}

export function StatusBadge({ status, onChange }: StatusBadgeProps) {
  const config = STATUS_CONFIG[status] ?? STATUS_CONFIG.not_started;

  if (!onChange) {
    return (
      <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${config.className}`}>
        {config.label}
      </span>
    );
  }

  return (
    <select
      value={status}
      onChange={(e) => onChange(e.target.value as CheckStatus)}
      className={`px-2 py-0.5 rounded-full text-xs font-medium border-0 cursor-pointer ${config.className}`}
    >
      {Object.entries(STATUS_CONFIG).map(([key, val]) => (
        <option key={key} value={key}>
          {val.label}
        </option>
      ))}
    </select>
  );
}
