export type CheckStatus = 'not_started' | 'in_progress' | 'complete' | 'blocked';

export interface Check {
  id: string;
  task: string;
  description: string;
  influences: string;
  notes: string;
  status: CheckStatus;
  responsibleParty: string;
  regionTags: string;
  sortOrder: number;
  projectId: string;
  createdAt: string;
  updatedAt: string;
}

export interface Project {
  id: string;
  name: string;
  address: string;
  acreage: number | null;
  createdAt: string;
  updatedAt: string;
  _count?: { checks: number };
}
