import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export default async function handler(req, res){
  const token = req.headers['x-admin-token'] || '';
  if(token !== process.env.ADMIN_API_TOKEN) return res.status(401).json({ error: 'no autorizado' });
  if(req.method === 'GET'){
    const items = await prisma.serviceRequest.findMany({ orderBy: { createdAt: 'desc' } });
    return res.status(200).json(items);
  }
  return res.status(405).end();
}
