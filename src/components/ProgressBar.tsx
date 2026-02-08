import type { Check } from '../types';

interface ProgressBarProps {
  checks: Check[];
}

export function ProgressBar({ checks }: ProgressBarProps) {
  const total = checks.length;
  if (total === 0) return null;

  const completed = checks.filter((c) => c.status === 'complete').length;
  const inProgress = checks.filter((c) => c.status === 'in_progress').length;
  const blocked = checks.filter((c) => c.status === 'blocked').length;
  const pct = Math.round((completed / total) * 100);

  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-1">
        <span className="text-sm font-medium text-gray-700">
          Progress: {completed}/{total} complete ({pct}%)
        </span>
        <div className="flex gap-3 text-xs text-gray-500">
          <span>{inProgress} in progress</span>
          <span>{blocked} blocked</span>
        </div>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2.5">
        <div
          className="bg-green-500 h-2.5 rounded-full transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
