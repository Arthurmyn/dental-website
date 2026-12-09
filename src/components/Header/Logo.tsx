import { useId } from 'react';
import { CLINIC } from '../../data/content';

/**
 * Logo placeholder. The reference logo is blurred, so this keeps only its footprint
 * and colour (a pale blue roundel). Set `clinic.logo` in the clinic profile to use a real mark.
 */
export function Logo({ size = 36 }: { size?: number }) {
  // Unique per instance: a gradient defined inside a hidden copy would not paint.
  const gradientId = useId();
  if (CLINIC.logo) {
    return <img src={CLINIC.logo} width={size} height={size} alt="" style={{ objectFit: 'contain' }} />;
  }
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={gradientId} cx="40%" cy="35%" r="70%">
          <stop offset="0" stopColor="#e9f6fa" />
          <stop offset="1" stopColor="#b9dfec" />
        </radialGradient>
      </defs>
      <circle cx="18" cy="18" r="18" fill={`url(#${gradientId})`} />
      <path
        d="M13.4 10.6c1.9-.6 3.1.4 4.6.4s2.7-1 4.6-.4c2.3.7 2.9 3.5 2.2 6-.6 2.3-1.3 3.5-1.6 6.1-.2 1.6-.6 3-1.7 3-1.4 0-1.4-3.7-3.5-3.7s-2.1 3.7-3.5 3.7c-1.1 0-1.5-1.4-1.7-3-.3-2.6-1-3.8-1.6-6.1-.7-2.5-.1-5.3 2.2-6Z"
        fill="#fff"
        opacity=".9"
      />
    </svg>
  );
}
