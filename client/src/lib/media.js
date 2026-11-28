// Helpers for showing Cloudinary media at the right size. Thumbnails ask
// Cloudinary for a small, square, smart-cropped copy instead of downloading
// the full 1600px photo (or a whole video file) for every tile.

const CLOUDINARY_UPLOAD = /^(https:\/\/res\.cloudinary\.com\/[^/]+\/(image|video)\/upload\/)(.*)$/;

function parse(url) {
  const m = typeof url === 'string' ? url.match(CLOUDINARY_UPLOAD) : null;
  if (!m) return null;
  // Drop a delivery transformation we already added (f_auto,q_auto) so it
  // isn't chained twice.
  return { prefix: m[1], kind: m[2], rest: m[3].replace(/^f_auto,q_auto\//, '') };
}

/** Square thumbnail for an image; falls back to the original URL. */
export function thumbUrl(item, size = 480) {
  const p = parse(item?.url);
  if (!p || p.kind !== 'image') return item?.url;
  return `${p.prefix}c_fill,g_auto,w_${size},h_${size}/f_auto,q_auto/${p.rest}`;
}

/** Still frame (first frame) of a Cloudinary video as a JPEG, or null. */
export function posterUrl(item, size = 480) {
  const p = parse(item?.url);
  if (!p || p.kind !== 'video') return null;
  const path = p.rest.split('?')[0].replace(/\.[a-z0-9]+$/i, '');
  return `${p.prefix}so_0,c_fill,w_${size},h_${size}/q_auto/${path}.jpg`;
}

/** "4 photos · 1 video" */
export function mediaSummary(media = []) {
  const videos = media.filter((m) => m.type === 'video').length;
  const photos = media.length - videos;
  const parts = [];
  if (photos) parts.push(`${photos} photo${photos > 1 ? 's' : ''}`);
  if (videos) parts.push(`${videos} video${videos > 1 ? 's' : ''}`);
  return parts.join(' · ');
}
