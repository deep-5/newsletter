import React from 'react';

/**
 * 32x32 original geometric AIRABoost Spark-A mark
 */
export const AiraBoostLogo: React.FC<{
  className?: string;
  size?: number;
  darkTile?: boolean;
}> = ({ className = '', size = 32, darkTile = false }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <defs>
      <linearGradient id="aira-brand-grad" x1="2" y1="2" x2="30" y2="30" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#4F46E5" />
        <stop offset="100%" stopColor="#7C3AED" />
      </linearGradient>
    </defs>
    {!darkTile && (
      <rect
        x="0.5"
        y="0.5"
        width="31"
        height="31"
        rx="9"
        fill="url(#aira-brand-grad)"
        stroke="#FFFFFF"
        strokeOpacity="0.16"
      />
    )}
    {/* Geometric A */}
    <path
      d="M14.5 8.5L8.5 23.5H11.6L13 19.8H18.4L19.8 23.5H23L17 8.5H14.5ZM13.9 17.3L15.75 12.2L17.6 17.3H13.9Z"
      fill="#FFFFFF"
    />
    {/* 4-point Spark */}
    <path
      d="M24.2 5.5L25 7.7L27.2 8.5L25 9.3L24.2 11.5L23.4 9.3L21.2 8.5L23.4 7.7L24.2 5.5Z"
      fill="#C4B5FD"
    />
  </svg>
);

/**
 * Clean geometric upvote arrow mark
 */
export const VoteArrowIcon: React.FC<{ className?: string; active?: boolean; featured?: boolean }> = ({
  className = 'w-4 h-4',
  active = false,
  featured = false,
}) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    <path
      d="M12 5L4.5 14H9.5V19H14.5V14H19.5L12 5Z"
      fill={active ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth={featured ? '2' : '1.8'}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const VerifiedBadge: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="10" fill="#4F46E5" />
    <path
      d="M8.5 12.4L10.9 14.8L15.6 9.8"
      stroke="#FFFFFF"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const FeaturedSparkBadge: React.FC<{ className?: string }> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg viewBox="0 0 16 16" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    <path
      d="M8 1L9.9 6.1L15 8L9.9 9.9L8 15L6.1 9.9L1 8L6.1 6.1L8 1Z"
      fill="#4F46E5"
    />
  </svg>
);

export const ProductLogoTile: React.FC<{
  name: string;
  bg: string;
  fg: string;
  icon: string;
  domain?: string;
  size?: 'sm' | 'md' | 'lg';
}> = ({ name, bg, fg, icon, domain, size = 'md' }) => {
  const [imgFailed, setImgFailed] = React.useState(false);

  const sizeClass =
    size === 'sm'
      ? 'w-9 h-9 rounded-[10px] text-sm'
      : size === 'lg'
        ? 'w-16 h-16 rounded-2xl text-2xl'
        : 'w-[52px] h-[52px] rounded-[13px] text-xl';

  const iconImgSize =
    size === 'sm' ? 'w-5 h-5' : size === 'lg' ? 'w-9 h-9' : 'w-7 h-7';

  if (domain && !imgFailed) {
    return (
      <div
        className={`${sizeClass} bg-surface flex items-center justify-center shrink-0 select-none border border-line shadow-xs overflow-hidden`}
        aria-label={`${name} logo`}
      >
        <img
          src={`https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=128`}
          alt={name}
          loading="lazy"
          onError={() => setImgFailed(true)}
          className={`${iconImgSize} object-contain rounded-md`}
        />
      </div>
    );
  }

  return (
    <div
      className={`${sizeClass} flex items-center justify-center font-bold shrink-0 select-none border border-black/10 dark:border-white/10 shadow-xs`}
      style={{ background: bg, color: fg }}
      aria-label={`${name} logo`}
    >
      <span>{icon}</span>
    </div>
  );
};
