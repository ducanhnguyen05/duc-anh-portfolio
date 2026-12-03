import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

/**
 * Prefixes an internal path with Astro's configured BASE_URL so links and assets
 * work identically for both root (`https://ducanhnguyen05.github.io/`) and
 * repository-subpath (`https://ducanhnguyen05.github.io/duc-anh-portfolio/`) builds.
 */
export function withBase(targetPath: string): string {
  if (
    targetPath.startsWith('http://') ||
    targetPath.startsWith('https://') ||
    targetPath.startsWith('mailto:')
  ) {
    return targetPath;
  }

  const rawBase = import.meta.env.BASE_URL || '/';
  const normalizedBase = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;

  if (targetPath === '/' || targetPath === '') {
    return normalizedBase;
  }

  if (targetPath.startsWith('#')) {
    return targetPath;
  }

  if (targetPath.startsWith('/#')) {
    return `${normalizedBase}${targetPath.slice(1)}`;
  }

  const cleanTarget = targetPath.startsWith('/') ? targetPath.slice(1) : targetPath;
  return `${normalizedBase}${cleanTarget}`;
}

/**
 * Returns the public base-resolved URL for an approved public CV PDF ONLY when
 * `enabled` is true AND the PDF file actually exists inside `public/`.
 */
export function resolvePublicCvUrl(publicRelativeFile: string, enabled = true): string | null {
  if (!enabled || !publicRelativeFile) {
    return null;
  }
  const cleanRel = publicRelativeFile.replace(/^\/+/, '');
  if (!cleanRel.toLowerCase().endsWith('.pdf')) {
    return null;
  }

  // Resolve `<projectRoot>/public/<cleanRel>` safely during static build
  const projectRoot = process.cwd();
  const candidateFromCwd = path.join(projectRoot, 'public', cleanRel);

  let exists = existsSync(candidateFromCwd);
  if (!exists) {
    try {
      const fallbackPath = fileURLToPath(new URL(`../../public/${cleanRel}`, import.meta.url));
      exists = existsSync(fallbackPath);
    } catch {
      exists = false;
    }
  }

  return exists ? withBase(`/${cleanRel}`) : null;
}
