import { getCloudflareContext } from '@opennextjs/cloudflare';
import { isLogoSlot, LOCAL_LOGO, newKitLogo } from '@/lib/brand-logo';

/**
 * The header and footer logo, resolved per request. This site's pages are
 * static with a read-only cache (open-next.config.ts), so anything read from the
 * brand kit while rendering a page would stay frozen until the next deploy.
 * Resolving the image here instead keeps the pages static and the logo live.
 */
export const dynamic = 'force-dynamic';

const KIT_URL =
  'https://website-api.tyashin.com/api/v1/public/brand-kit.json?projectId=69f1354e7766b41fbc101ded';
const FRESH_MS = 300_000;
/** A visitor is waiting: past this, answer with the local file; the read carries on for the next one. */
const DEADLINE_MS = 1_000;

interface Entry {
  at: number;
  kit: unknown;
}
let memo: Entry | undefined;

/** Cloudflare's per-location cache; undefined under `next start`. */
const edge = () => (globalThis as { caches?: { default?: Cache } }).caches?.default;

async function refresh(): Promise<Entry | undefined> {
  try {
    const res = await fetch(KIT_URL, { cache: 'no-store', signal: AbortSignal.timeout(10_000) });
    if (!res.ok) return undefined;
    memo = { at: Date.now(), kit: await res.json() };
    await edge()?.put(
      KIT_URL,
      new Response(JSON.stringify(memo), {
        headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=86400' },
      }),
    );
    return memo;
  } catch {
    return undefined;
  }
}

/**
 * The last known kit at once, refreshed in the background when over 5 minutes
 * old. A cold isolate reads it from the edge cache: asking the API every time
 * made the header logo wait about a second.
 */
async function brandKit(): Promise<unknown> {
  const known = memo ?? (await edge()?.match(KIT_URL).then((r) => r?.json() as Promise<Entry>).catch(() => undefined));
  if (known) memo = known;
  if (known && Date.now() - known.at < FRESH_MS) return known.kit;

  const next = refresh();
  try {
    getCloudflareContext().ctx.waitUntil(next);
  } catch {
    /* next start */
  }
  if (known) return known.kit;
  const deadline = new Promise<undefined>((r) => setTimeout(() => r(undefined), DEADLINE_MS));
  return (await Promise.race([next, deadline]))?.kit;
}

export async function GET(req: Request, { params }: { params: Promise<{ slot: string }> }) {
  const { slot } = await params;
  if (!isLogoSlot(slot)) return new Response('Not found', { status: 404 });

  const kit = await brandKit();
  const headers = {
    'Cache-Control': kit ? 'public, max-age=300, stale-while-revalidate=86400' : 'public, max-age=30',
  };
  const url = newKitLogo(kit, slot);
  if (url) return new Response(null, { status: 302, headers: { ...headers, Location: url } });

  const local = LOCAL_LOGO[slot];
  try {
    const assets = (getCloudflareContext().env as { ASSETS?: { fetch(u: URL): Promise<Response> } }).ASSETS;
    const file = await assets?.fetch(new URL(local, req.url));
    if (file?.ok) return new Response(file.body, { headers: { ...headers, 'Content-Type': 'image/webp' } });
  } catch {
    /* next start: no assets binding */
  }
  return new Response(null, { status: 302, headers: { ...headers, Location: local } });
}
