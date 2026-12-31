interface BrandLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

const LOGO_SRC = '/assets/aistudio/LOGO_b5f7d6f4.png';

export function BrandLogo({ variant = 'light', compact = false }: BrandLogoProps) {
  const isDark = variant === 'dark';

  return (
    <span className="inline-flex items-center gap-2.5 sm:gap-3 shrink-0 select-none">
      {/* Official company emblem cropped cleanly to frame the centered Texas mark */}
      <span
        className={`relative shrink-0 overflow-hidden inline-flex items-center justify-center ${
          compact ? 'w-11 h-11' : 'w-11 h-11 sm:w-12 sm:h-12 md:w-[52px] md:h-[52px]'
        } ${isDark ? 'rounded-md bg-white' : ''}`}
      >
        <img
          src={LOGO_SRC}
          alt="Prime Tax & Book Keeping Solutions logo"
          referrerPolicy="no-referrer"
          className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[46%] h-[118%] w-auto max-w-none pointer-events-none ${
            isDark ? '' : 'mix-blend-multiply'
          }`}
        />
      </span>

      <span
        className={`font-display font-bold tracking-tight whitespace-nowrap ${
          compact ? 'text-base' : 'text-[15px] sm:text-base lg:text-[17px]'
        } ${isDark ? 'text-white' : 'text-navy-900'}`}
      >
        Prime Tax <span className={isDark ? 'text-crimson-400' : 'text-crimson-600'}>&amp;</span>{' '}
        Book Keeping
        <span className="hidden xl:inline"> Solutions</span>
      </span>
    </span>
  );
}
