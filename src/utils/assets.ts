/**
 * Résout un chemin d'asset du dossier public/ par rapport à BASE_URL de Vite
 * afin de fonctionner aussi bien à la racine (Vercel/Cloudflare) qu'en sous-chemin (GitHub Pages).
 */
export function publicAsset(path: string): string {
  const normalized = path.replace(/^\/+/, '');
  return `${import.meta.env.BASE_URL}${normalized}`;
}
