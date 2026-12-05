import { LINKS_CONFIG, type AssetLogos } from '@/data/links';

interface LogoMarkProps {
  brand: keyof AssetLogos;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  surface?: 'light' | 'dark';
}

/**
 * Renders every official logo in identical rectangular dimensions, matching each
 * logo's native background color cleanly while keeping the VIT-AP official seal crisp.
 */
export function LogoMark({
  brand,
  className = '',
  size = 'lg',
  surface = 'dark',
}: LogoMarkProps) {
  const logo = LINKS_CONFIG.logos[brand];

  const dimensionClasses =
    size === 'sm'
      ? 'w-[120px] h-[48px] px-2 py-1.5'
      : size === 'md'
        ? 'w-[144px] h-[58px] px-2.5 py-2'
        : 'w-[146px] sm:w-[176px] h-[60px] sm:h-[70px] px-3 py-2';

  const frameStyle = (() => {
    if (brand === 'vlaunchpad') {
      // Exact crimson match of vlaunchpad-logo.jpg
      return 'bg-[#B50D1C] border-[#B50D1C]';
    }
    if (brand === 'iiec') {
      // Blends pure-black background into dark surfaces; crisp black plaque on light surfaces
      return surface === 'dark'
        ? 'bg-transparent border-white/10'
        : 'bg-[#000000] border-black/15';
    }
    if (brand === 'vtbif') {
      // Exact off-white match of vtbif-logo.jpg so edges disappear cleanly inside the rectangle
      return surface === 'dark'
        ? 'bg-[#F4F4F4] border-white/15'
        : 'bg-[#F4F4F4] border-black/10';
    }
    if (brand === 'vitap') {
      // Keeps official VIT-AP seal clearly visible on dark backgrounds
      return surface === 'dark'
        ? 'bg-[#FFFFFF] border-white/15'
        : 'bg-transparent border-black/10';
    }
    return 'bg-[#101218] border-white/15';
  })();

  const imgBlendClass =
    brand === 'iiec' && surface === 'dark'
      ? 'mix-blend-screen'
      : brand === 'vtbif'
        ? 'mix-blend-multiply'
        : '';

  return (
    <span
      className={`inline-flex items-center justify-center rounded-none border shrink-0 overflow-hidden ${dimensionClasses} ${frameStyle} ${className}`}
    >
      <img
        src={logo.src}
        alt={logo.alt}
        loading="eager"
        decoding="async"
        className={`w-full h-full object-contain select-none ${imgBlendClass}`}
      />
    </span>
  );
}
