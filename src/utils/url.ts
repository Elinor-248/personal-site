// GitHub Pages 部署在子路徑 /personal-site 底下，站內連結一律經過這裡補上 base
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

export function withBase(path: string) {
  if (!path || !path.startsWith('/') || path.startsWith('//')) return path;
  return `${BASE}${path}`;
}
