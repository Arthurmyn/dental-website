/**
 * Neutral stand-ins for every human photo on the page.
 *
 * Each placeholder keeps the footprint of the original image so the layout does not
 * shift when real photography is dropped in: pass `src` and the component renders
 * the photo instead of the silhouette, with identical sizing and rounding.
 */
import { useId, type CSSProperties } from 'react';
import styles from './Placeholders.module.css';

type PhotoProps = {
  /** Real photo URL. When omitted, a neutral silhouette is shown. */
  src?: string;
  alt: string;
  className?: string;
  style?: CSSProperties;
};

/** Square/rectangular framed portrait (doctor cards, avatars). */
export function PortraitPlaceholder({ src, alt, className = '', style }: PhotoProps) {
  if (src) {
    return <img className={`${styles.photo} ${className}`} style={style} src={src} alt={alt} loading="lazy" />;
  }
  return (
    <div className={`${styles.portrait} ${className}`} style={style} role="img" aria-label={alt}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <circle cx="50" cy="42" r="17" fill="currentColor" />
        <path d="M14 100c2-20 17-33 36-33s34 13 36 33Z" fill="currentColor" />
      </svg>
    </div>
  );
}

/** Group photo stand-in (the black-and-white family photo). */
export function GroupPlaceholder({ src, alt, className = '', style }: PhotoProps) {
  if (src) {
    return <img className={`${styles.photo} ${className}`} style={style} src={src} alt={alt} loading="lazy" />;
  }
  return (
    <div className={`${styles.group} ${className}`} style={style} role="img" aria-label={alt}>
      <svg viewBox="0 0 100 140" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <g fill="currentColor">
          <circle cx="58" cy="40" r="10" opacity=".55" />
          <path d="M36 140c0-28 10-48 22-48s22 20 22 48Z" opacity=".55" />
          <circle cx="26" cy="64" r="10" opacity=".8" />
          <path d="M2 140c0-26 10-40 24-40s24 14 24 40Z" opacity=".8" />
          <circle cx="76" cy="58" r="10" opacity=".8" />
          <path d="M52 140c0-28 10-42 24-42s24 14 24 42Z" opacity=".8" />
          <circle cx="50" cy="70" r="11" />
          <path d="M24 140c0-26 12-40 26-40s26 14 26 40Z" />
        </g>
      </svg>
    </div>
  );
}

/** Silhouette geometry per cut-out, drawn in the footprint of the original photo. */
const CUTOUTS = {
  /** Hero patient: 424×522, long hair, shoulders spanning the full width. */
  patient: {
    viewBox: '0 0 424 522',
    hair: 'M212 2c78 0 122 58 122 150 0 70-14 120-36 168H126c-22-48-36-98-36-168 0-92 44-150 122-150Z',
    face: { cx: 212, cy: 168, rx: 70, ry: 90 },
    neck: 'M180 238h64l8 92h-80Z',
    body: 'M0 522V440c0-52 36-84 104-102l70-18h76l70 18c68 18 104 50 104 102v82Z',
  },
  /** Founder: 490×487, head rising above the card edge, suit shoulders full width. */
  founder: {
    viewBox: '0 0 490 487',
    hair: 'M266 4c58 0 96 40 96 104 0 20-3 38-8 54H178c-5-16-8-34-8-54 0-64 38-104 96-104Z',
    face: { cx: 266, cy: 128, rx: 78, ry: 100 },
    neck: 'M226 205h80l10 80H216Z',
    body: 'M0 487V362c0-44 34-70 96-86l98-26h144l98 26c32 8 54 22 54 40v171Z',
  },
} as const;

type CutoutProps = PhotoProps & { variant: keyof typeof CUTOUTS };

/**
 * Cut-out person stand-in (hero patient, founder): no frame, the silhouette sits
 * directly on the background exactly where the cut-out photo was.
 */
export function CutoutPlaceholder({ src, alt, className = '', style, variant }: CutoutProps) {
  const gradientId = useId();
  if (src) {
    return <img className={`${styles.cutoutPhoto} ${className}`} style={style} src={src} alt={alt} />;
  }
  const shape = CUTOUTS[variant];
  return (
    <div className={`${styles.cutout} ${className}`} style={style} role="img" aria-label={alt}>
      <svg viewBox={shape.viewBox} preserveAspectRatio="xMidYMax meet" aria-hidden="true">
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="currentColor" stopOpacity=".9" />
            <stop offset="1" stopColor="currentColor" />
          </linearGradient>
        </defs>
        <path d={shape.hair} fill="currentColor" opacity=".55" />
        <g fill={`url(#${gradientId})`}>
          <path d={shape.neck} />
          <ellipse {...shape.face} />
          <path d={shape.body} />
        </g>
      </svg>
    </div>
  );
}
