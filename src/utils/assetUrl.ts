export function resolveAssetUrl(src: string): string {
  if (/^(https?:)?\/\/|^data:/i.test(src)) {
    return src;
  }
  const clean = src.replace(/^\/+/, '');
  const base = import.meta.env.BASE_URL || './';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${clean}`;
}
