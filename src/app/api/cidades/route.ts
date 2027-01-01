import { buscar } from '@/lib/cidades';

export const runtime = 'nodejs';
export const maxDuration = 20;

export function GET(req: Request) {
  const u = new URL(req.url).searchParams;
  const q = (u.get('q') ?? '').slice(0, 60);
  return Response.json(buscar(q, u.get('l') ?? 'PT'), { headers: { 'Cache-Control': q ? 'public, max-age=3600, s-maxage=604800' : 'no-store' } });
}
