import type { ReactNode } from 'react';

interface BiDiTextProps {
  children: ReactNode;
  dir?: 'ltr' | 'rtl' | 'auto';
  className?: string;
}

/**
 * Isolates mixed-direction inline text (such as reference numbers, phone numbers,
 * emails, dates, or inline Urdu/English phrases) using semantic <bdi> so surrounding
 * punctuation and numerals never scramble across RTL/LTR boundaries.
 */
export function BiDiText({ children, dir = 'auto', className = '' }: BiDiTextProps) {
  const scriptClass =
    dir === 'ltr' ? 'latin-script' : dir === 'rtl' ? 'urdu-script' : 'bidi-isolate';

  return (
    <bdi dir={dir} className={`${scriptClass} ${className}`.trim()}>
      {children}
    </bdi>
  );
}
