import { publicAsset } from '../utils/assets';

interface BrandLogoProps {
  variant?: 'medallion' | 'light-surface' | 'hero-seal';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * Intégration stricte et fidèle du logo officiel de référence (Section 03).
 * Aucun redessin approximatif : sur fond sombre, le logo est présenté dans
 * un médaillon circulaire ivoire/blanc qui préserve intégralement les traits,
 * la calligraphie « Café du Rail » et les deux courbes rails jaune & céruléen.
 */
export function BrandLogo({
  variant = 'medallion',
  size = 'md',
  className = '',
}: BrandLogoProps) {
  return (
    <span className={`brand-logo brand-logo--${variant} brand-logo--${size} ${className}`}>
      <img
        src={publicAsset('assets/brand/logo-reference.png')}
        alt="Logo officiel Le Café du Rail — Thiès"
        width={225}
        height={225}
        decoding="async"
      />
    </span>
  );
}
