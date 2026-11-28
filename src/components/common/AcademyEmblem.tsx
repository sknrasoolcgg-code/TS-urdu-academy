interface AcademyEmblemProps {
  className?: string;
  variant?: 'emerald' | 'light';
}

/**
 * Institutional geometric emblem combining a classical Deccan pointed arch
 * and an open literary manuscript book, designed as a scalable vector insignia.
 */
export function AcademyEmblem({ className = 'h-9 w-9', variant = 'emerald' }: AcademyEmblemProps) {
  const strokePrimary = variant === 'emerald' ? '#14532D' : '#FAF8F3';
  const strokeGold = '#C5A46D';
  const fillBg = variant === 'emerald' ? '#0B3B2E' : '#14532D';

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="44" height="44" rx="2" fill={fillBg} stroke={strokeGold} strokeWidth="1.25" />
      <rect x="5" y="5" width="38" height="38" rx="1" stroke={strokeGold} strokeOpacity="0.45" strokeWidth="0.75" />
      {/* Deccan cusped arch silhouette */}
      <path
        d="M12 35V22C12 16.5 17 12.5 24 9.5C31 12.5 36 16.5 36 22V35"
        stroke={strokeGold}
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Open manuscript book */}
      <path
        d="M16 31.5C18.5 30.2 21.3 30.2 24 31.5C26.7 30.2 29.5 30.2 32 31.5V22.5C29.5 21.2 26.7 21.2 24 22.5C21.3 21.2 18.5 21.2 16 22.5V31.5Z"
        stroke="#FAF8F3"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M24 22.5V31.5" stroke={strokeGold} strokeWidth="1.2" />
      {/* Subtle calligraphy nib crown */}
      <path d="M24 14L25.8 17L24 19.2L22.2 17L24 14Z" fill={strokeGold} stroke={strokePrimary} strokeWidth="0.4" />
    </svg>
  );
}
