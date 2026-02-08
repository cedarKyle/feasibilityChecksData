import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useChecks } from '../hooks/useChecks';
import { CheckTable } from '../components/CheckTable';
import type { Project } from '../types';

export function ProjectView() {
  const { id } = useParams<{ id: string }>();
  const { checks, loading, addCheck, updateCheck, deleteCheck } = useChecks(id);
  const [project, setProject] = useState<Project | null>(null);

  useEffect(() => {
    if (!id) return;
    fetch(`/api/projects/${id}`)
      .then((r) => r.json())
      .then(setProject);
  }, [id]);

  if (loading || !project) {
    return <p className="text-center py-12 text-gray-400">Loading...</p>;
  }

  return (
    <div className="max-w-[1400px] mx-auto p-6">
      <div className="flex items-center gap-3 mb-6">
        <Link
          to="/"
          className="text-gray-400 hover:text-gray-600 transition-colors"
          title="Back to dashboard"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path
              fillRule="evenodd"
              d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z"
              clipRule="evenodd"
            />
          </svg>
        </Link>
        <div>
          <h1 className="text-xl font-bold text-gray-900">{project.name}</h1>
          <div className="flex gap-3 text-xs text-gray-500">
            {project.address && <span>{project.address}</span>}
            {project.acreage && <span>{project.acreage} acres</span>}
          </div>
        </div>
      </div>

      <CheckTable
        checks={checks}
        onUpdate={updateCheck}
        onDelete={deleteCheck}
        onAdd={() => addCheck()}
      />
    </div>
  );
}
