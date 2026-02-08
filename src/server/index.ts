import express from 'express';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// ── Projects ──────────────────────────────────────────────

app.get('/api/projects', async (_req, res) => {
  const projects = await prisma.project.findMany({
    orderBy: { createdAt: 'desc' },
    include: { _count: { select: { checks: true } } },
  });
  res.json(projects);
});

app.post('/api/projects', async (req, res) => {
  const { name, address, acreage, seedChecks } = req.body;
  const project = await prisma.project.create({
    data: { name, address: address ?? '', acreage: acreage ?? null },
  });

  if (seedChecks !== false) {
    // Copy seed template checks from the default project if it exists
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
  res.status(201).json(result);
});

app.get('/api/projects/:id', async (req, res) => {
  const project = await prisma.project.findUnique({
    where: { id: req.params.id },
  });
  if (!project) return res.status(404).json({ error: 'Not found' });
  res.json(project);
});

app.delete('/api/projects/:id', async (req, res) => {
  await prisma.project.delete({ where: { id: req.params.id } });
  res.status(204).end();
});

// ── Checks ────────────────────────────────────────────────

app.get('/api/projects/:id/checks', async (req, res) => {
  const checks = await prisma.check.findMany({
    where: { projectId: req.params.id },
    orderBy: { sortOrder: 'asc' },
  });
  res.json(checks);
});

app.post('/api/projects/:id/checks', async (req, res) => {
  const maxOrder = await prisma.check.aggregate({
    where: { projectId: req.params.id },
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
      projectId: req.params.id,
    },
  });
  res.status(201).json(check);
});

app.patch('/api/checks/:id', async (req, res) => {
  const { task, description, influences, notes, status, responsibleParty, regionTags, sortOrder } =
    req.body;
  const check = await prisma.check.update({
    where: { id: req.params.id },
    data: {
      ...(task !== undefined && { task }),
      ...(description !== undefined && { description }),
      ...(influences !== undefined && { influences }),
      ...(notes !== undefined && { notes }),
      ...(status !== undefined && { status }),
      ...(responsibleParty !== undefined && { responsibleParty }),
      ...(regionTags !== undefined && { regionTags }),
      ...(sortOrder !== undefined && { sortOrder }),
    },
  });
  res.json(check);
});

app.delete('/api/checks/:id', async (req, res) => {
  await prisma.check.delete({ where: { id: req.params.id } });
  res.status(204).end();
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
