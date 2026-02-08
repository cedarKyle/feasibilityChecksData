import { useState, useEffect, useCallback } from 'react';
import type { Check } from '../types';

const API = '/api';

export function useChecks(projectId: string | undefined) {
  const [checks, setChecks] = useState<Check[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchChecks = useCallback(async () => {
    if (!projectId) return;
    setLoading(true);
    const res = await fetch(`${API}/projects/${projectId}/checks`);
    const data = await res.json();
    setChecks(data);
    setLoading(false);
  }, [projectId]);

  useEffect(() => {
    fetchChecks();
  }, [fetchChecks]);

  const addCheck = async (check?: Partial<Check>) => {
    if (!projectId) return;
    const res = await fetch(`${API}/projects/${projectId}/checks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(check ?? {}),
    });
    const newCheck = await res.json();
    setChecks((prev) => [...prev, newCheck]);
    return newCheck;
  };

  const updateCheck = async (id: string, updates: Partial<Check>) => {
    const res = await fetch(`${API}/checks/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates),
    });
    const updated = await res.json();
    setChecks((prev) => prev.map((c) => (c.id === id ? updated : c)));
    return updated;
  };

  const deleteCheck = async (id: string) => {
    await fetch(`${API}/checks/${id}`, { method: 'DELETE' });
    setChecks((prev) => prev.filter((c) => c.id !== id));
  };

  return { checks, loading, fetchChecks, addCheck, updateCheck, deleteCheck };
}
