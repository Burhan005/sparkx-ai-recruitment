import React, { useState, useEffect } from 'react';

/**
 * Hook to reactively track dark mode on <html> tag
 */
function useIsDarkMode() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof document === 'undefined') return false;
    return document.documentElement.classList.contains('dark');
  });

  useEffect(() => {
    if (typeof document === 'undefined') return;
    setIsDark(document.documentElement.classList.contains('dark'));
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains('dark'));
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });
    return () => observer.disconnect();
  }, []);

  return isDark;
}

/**
 * Spark Business Solutions Emblem Mark
 * Renders the user-provided Spark Business Solutions emblem (/spark-mark.png)
 * with adaptive dark-mode contrast backing.
 */
export function AreteEmblem({
  size = 36,
  className = '',
  forceTheme, // optional: 'light' | 'dark'
}) {
  const isDarkDetected = useIsDarkMode();
  const isDark = forceTheme ? forceTheme === 'dark' : isDarkDetected;

  return (
    <div
      style={{ width: size, height: size }}
      className={`inline-flex items-center justify-center shrink-0 rounded-xl overflow-hidden transition-all duration-300 ${
        isDark ? 'bg-white/95 p-0.5 shadow-sm' : 'bg-transparent'
      } ${className}`}
    >
      <img
        src="/spark-mark.png"
        alt="Spark Business Solutions"
        className="w-full h-full object-contain select-none pointer-events-none"
        draggable={false}
      />
    </div>
  );
}

/**
 * Brand Signature Lockup — Spark Business Solutions
 * Note: Exported as AreteLogo for backward compatibility across all layouts.
 */
export default function AreteLogo({
  variant = 'horizontal', // 'horizontal' | 'mark' | 'icon'
  size = 'md',
  subtitle = 'CONNECTING TALENT | DRIVING SUCCESS',
  showSubtitle = true,
  badge,
  forceTheme, // optional: 'light' | 'dark'
  className = '',
  onClick,
}) {
  const pixelSizes = {
    xs: { mark: 24, text: 'text-sm tracking-[0.14em]', sub: 'text-[7.5px] tracking-[0.18em]', gap: 'gap-2', badge: 'text-[8.5px] px-1 py-0.2' },
    sm: { mark: 30, text: 'text-base tracking-[0.16em]', sub: 'text-[8px] tracking-[0.2em]', gap: 'gap-2.5', badge: 'text-[9px] px-1.5 py-0.5' },
    md: { mark: 40, text: 'text-lg sm:text-xl tracking-[0.18em]', sub: 'text-[9px] sm:text-[9.5px] tracking-[0.22em]', gap: 'gap-3', badge: 'text-[10px] px-2 py-0.5' },
    lg: { mark: 54, text: 'text-2xl sm:text-3xl tracking-[0.2em]', sub: 'text-[10.5px] sm:text-[11px] tracking-[0.24em]', gap: 'gap-3.5', badge: 'text-[11px] px-2.5 py-0.5' },
  };

  const currentSize = pixelSizes[size] || pixelSizes.md;

  // Normalize legacy default subtitle if passed explicitly
  const resolvedSubtitle =
    subtitle === 'WHERE TALENT MEETS INTELLIGENCE'
      ? 'CONNECTING TALENT | DRIVING SUCCESS'
      : subtitle;

  // Variant: Standalone App Icon Tile
  if (variant === 'icon') {
    const tileSizes = {
      xs: 'w-8 h-8 rounded-xl',
      sm: 'w-10 h-10 rounded-xl',
      md: 'w-12 h-12 rounded-2xl',
      lg: 'w-16 h-16 rounded-3xl',
    };
    return (
      <div
        onClick={onClick}
        className={`${tileSizes[size] || tileSizes.md} bg-white border border-amber-600/35 shadow-md flex items-center justify-center shrink-0 p-1 ${onClick ? 'cursor-pointer hover:border-amber-500/60' : ''} ${className}`}
        title="Spark Business Solutions"
      >
        <img
          src="/spark-mark.png"
          alt="Spark Business Solutions"
          className="w-full h-full object-contain select-none"
          draggable={false}
        />
      </div>
    );
  }

  // Variant: Standalone Emblem Mark
  if (variant === 'mark') {
    return (
      <div onClick={onClick} className={`inline-flex items-center shrink-0 ${onClick ? 'cursor-pointer' : ''} ${className}`}>
        <AreteEmblem size={currentSize.mark} forceTheme={forceTheme} />
      </div>
    );
  }

  // Variant: Primary Horizontal Brand Signature
  return (
    <div
      onClick={onClick}
      className={`inline-flex items-center ${currentSize.gap} select-none ${onClick ? 'cursor-pointer group' : ''} ${className}`}
    >
      <div className="shrink-0 flex items-center justify-center">
        <AreteEmblem size={currentSize.mark} forceTheme={forceTheme} />
      </div>

      <div className="flex flex-col min-w-0 justify-center">
        <div className="flex items-center gap-2 leading-none">
          <span
            className={`font-sans font-extrabold uppercase text-[#0B1D3A] dark:text-[#FAF8F5] ${currentSize.text} transition-colors group-hover:text-amber-600 dark:group-hover:text-amber-400 select-none`}
            style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
          >
            SPARK
          </span>
          <span
            className={`font-sans font-bold uppercase text-amber-700 dark:text-amber-400 ${currentSize.sub} tracking-[0.14em] truncate`}
          >
            BUSINESS SOLUTIONS
          </span>
          {badge && (
            <span className={`font-mono font-bold uppercase rounded-md bg-amber-500/10 dark:bg-amber-400/15 text-amber-800 dark:text-amber-300 border border-amber-500/25 ${currentSize.badge}`}>
              {badge}
            </span>
          )}
        </div>

        {showSubtitle && resolvedSubtitle && (
          <span
            className={`text-stone-600 dark:text-[#A89E92] font-semibold uppercase mt-1 truncate ${currentSize.sub}`}
            style={{ fontFamily: "'Inter', 'Plus Jakarta Sans', sans-serif" }}
          >
            {resolvedSubtitle}
          </span>
        )}
      </div>
    </div>
  );
}
