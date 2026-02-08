import type { VercelRequest, VercelResponse } from '@vercel/node';
import { prisma } from '../../_lib/prisma.js';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const projectId = req.query.id as string;

  if (req.method === 'GET') {
    const checks = await prisma.check.findMany({
      where: { projectId },
      orderBy: { sortOrder: 'asc' },
    });
    return res.json(checks);
  }

  if (req.method === 'POST') {
    const maxOrder = await prisma.check.aggregate({
      where: { projectId },
      _max: { sortOrder: true },
    });
    const nextOrder = (maxOrder._max.sortOrder ?? -1) + 1;

    const check = await prisma.check.create({
      data: {
        task: req.body.task ?? 'New Check',
        description: req.body.description ?? '',
        influences: req.body.influences ?? '',
        notes: req.body.notes ?? '',
        status: req.body.status ?? 'not_started',
        responsibleParty: req.body.responsibleParty ?? '',
        regionTags: req.body.regionTags ?? 'All',
        sortOrder: nextOrder,
        projectId,
      },
    });
    return res.status(201).json(check);
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
