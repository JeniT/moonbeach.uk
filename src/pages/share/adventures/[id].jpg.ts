// The picture shown when an adventure's page is shared (Bluesky, Mastodon, Slack…).
// Link previews are wide (1200×630), and the covers are tall, so the whole cover
// is set on the site's dark ink rather than cropped. Made at build time for every
// adventure with a cover; nothing to do by hand.
import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import { join } from 'node:path';
import sharp from 'sharp';

export const WIDTH = 1200;
export const HEIGHT = 630;
const INK = '#24180f';

export const getStaticPaths = (async () => {
  const items = await getCollection('adventures', ({ data }) => !data.draft && !data.comingSoon && !!data.cover);
  return items.map((entry) => ({ params: { id: entry.id }, props: { src: entry.data.cover!.src } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
  const file = join(process.cwd(), 'public', props.src);
  const cover = await sharp(file)
    .resize({ height: HEIGHT - 60, width: WIDTH - 60, fit: 'inside' })
    .toBuffer();
  const jpg = await sharp({ create: { width: WIDTH, height: HEIGHT, channels: 3, background: INK } })
    .composite([{ input: cover, gravity: 'centre' }])
    .jpeg({ quality: 85, mozjpeg: true })
    .toBuffer();
  return new Response(new Uint8Array(jpg), { headers: { 'Content-Type': 'image/jpeg' } });
};
