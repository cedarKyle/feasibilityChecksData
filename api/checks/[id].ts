import type { VercelRequest, VercelResponse } from '@vercel/node';
import { prisma } from '../_lib/prisma.js';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const id = req.query.id as string;

  if (req.method === 'PATCH') {
    const { task, description, influences, notes, status, responsibleParty, regionTags, sortOrder } =
      req.body;
    const check = await prisma.check.update({
      where: { id },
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
    return res.json(check);
  }

  if (req.method === 'DELETE') {
    await prisma.check.delete({ where: { id } });
    return res.status(204).end();
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
