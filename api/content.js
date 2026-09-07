import { Redis } from '@upstash/redis';

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL,
  token: process.env.UPSTASH_REDIS_REST_TOKEN
});

const CONTENT_KEY = 'travelfans_content';

export default async function handler(req, res) {
  if (req.method === 'GET') {
    try {
      const data = await redis.get(CONTENT_KEY);
      res.status(200).json({ content: data || null });
    } catch (err) {
      res.status(500).json({ error: 'No se pudo leer el contenido' });
    }
    return;
  }

  if (req.method === 'POST') {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.replace('Bearer ', '');

    if (!process.env.ADMIN_API_SECRET || token !== process.env.ADMIN_API_SECRET) {
      res.status(401).json({ error: 'No autorizado' });
      return;
    }

    try {
      await redis.set(CONTENT_KEY, req.body);
      res.status(200).json({ ok: true });
    } catch (err) {
      res.status(500).json({ error: 'No se pudo guardar el contenido' });
    }
    return;
  }

  res.status(405).json({ error: 'Método no permitido' });
}