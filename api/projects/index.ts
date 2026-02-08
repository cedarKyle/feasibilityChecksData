import type { VercelRequest, VercelResponse } from '@vercel/node';
import { prisma } from '../_lib/prisma.js';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method === 'GET') {
    const projects = await prisma.project.findMany({
      orderBy: { createdAt: 'desc' },
      include: { _count: { select: { checks: true } } },
    });
    return res.json(projects);
  }

  if (req.method === 'POST') {
    const { name, address, acreage, seedChecks } = req.body;
    const project = await prisma.project.create({
      data: { name, address: address ?? '', acreage: acreage ?? null },
    });

    if (seedChecks !== false) {
      const templateChecks = await prisma.check.findMany({
        where: { projectId: 'default-project' },
        orderBy: { sortOrder: 'asc' },
      });

      if (templateChecks.length > 0) {
        await prisma.check.createMany({
          data: templateChecks.map((c, i) => ({
            task: c.task,
            description: c.description,
            influences: c.influences,
            notes: c.notes,
            status: 'not_started',
            responsibleParty: c.responsibleParty,
            regionTags: c.regionTags,
            sortOrder: i,
            projectId: project.id,
          })),
        });
      }
    }

    const result = await prisma.project.findUnique({
      where: { id: project.id },
      include: { _count: { select: { checks: true } } },
    });
    return res.status(201).json(result);
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
