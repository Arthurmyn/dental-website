import { useId, type SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function base({ size = 16, ...rest }: IconProps): SVGProps<SVGSVGElement> {
  return {
    width: size,
    height: size,
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
    focusable: false,
    ...rest,
  };
}

export const ArrowUpRight = (p: IconProps) => (
  <svg viewBox="0 0 16 16" {...base(p)}>
    <path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" />
  </svg>
);

export const ArrowRight = (p: IconProps) => (
  <svg viewBox="0 0 16 16" {...base(p)}>
    <path d="M3 8h10M9 4l4 4-4 4" />
  </svg>
);

export const ArrowLeft = (p: IconProps) => (
  <svg viewBox="0 0 16 16" {...base(p)}>
    <path d="M13 8H3M7 4 3 8l4 4" />
  </svg>
);

export const ChevronRight = (p: IconProps) => (
  <svg viewBox="0 0 16 16" {...base(p)}>
    <path d="m6 3.5 4.5 4.5L6 12.5" />
  </svg>
);

export const ChevronDown = (p: IconProps) => (
  <svg viewBox="0 0 16 16" {...base(p)}>
    <path d="m4 6 4 4 4-4" />
  </svg>
);

export const MapPin = (p: IconProps) => (
  <svg viewBox="0 0 20 20" {...base(p)}>
    <path d="M10 18s5.5-5.1 5.5-9.3A5.5 5.5 0 0 0 4.5 8.7C4.5 12.9 10 18 10 18Z" />
    <circle cx="10" cy="8.6" r="2" />
  </svg>
);

export const Phone = (p: IconProps) => (
  <svg viewBox="0 0 20 20" {...base(p)}>
    <path d="M16.9 13.6v2.3a1.5 1.5 0 0 1-1.7 1.5 15 15 0 0 1-6.5-2.3 14.8 14.8 0 0 1-4.6-4.6A15 15 0 0 1 1.8 4 1.5 1.5 0 0 1 3.3 2.4h2.3a1.5 1.5 0 0 1 1.5 1.3c.1.7.3 1.5.6 2.2a1.5 1.5 0 0 1-.4 1.6l-1 1a12 12 0 0 0 4.6 4.6l1-1a1.5 1.5 0 0 1 1.6-.4c.7.3 1.5.5 2.2.6a1.5 1.5 0 0 1 1.3 1.5Z" />
  </svg>
);

export const Eye = (p: IconProps) => (
  <svg viewBox="0 0 20 20" {...base(p)}>
    <path d="M1.7 10S4.7 4.2 10 4.2 18.3 10 18.3 10 15.3 15.8 10 15.8 1.7 10 1.7 10Z" />
    <circle cx="10" cy="10" r="2.5" />
  </svg>
);

export const Clock = (p: IconProps) => (
  <svg viewBox="0 0 16 16" {...base(p)}>
    <circle cx="8" cy="8" r="6.2" />
    <path d="M8 4.8V8l2.2 1.4" />
  </svg>
);

export const Menu = (p: IconProps) => (
  <svg viewBox="0 0 20 20" {...base(p)}>
    <path d="M3 6h14M3 10h14M3 14h14" />
  </svg>
);

export const Close = (p: IconProps) => (
  <svg viewBox="0 0 20 20" {...base(p)}>
    <path d="M5 5l10 10M15 5 5 15" />
  </svg>
);

export const Check = (p: IconProps) => (
  <svg viewBox="0 0 16 16" {...base(p)}>
    <path d="m3.5 8.5 3 3 6-7" />
  </svg>
);

/** Instagram brand mark: gradient rounded square with the camera outline. */
export const InstagramLogo = ({ size = 24 }: { size?: number }) => {
  const id = useId();
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={id} cx="30%" cy="107%" r="150%">
          <stop offset="0" stopColor="#fdf497" />
          <stop offset=".1" stopColor="#fdf497" />
          <stop offset=".5" stopColor="#fd5949" />
          <stop offset=".68" stopColor="#d6249f" />
          <stop offset="1" stopColor="#285aeb" />
        </radialGradient>
      </defs>
      <rect width="24" height="24" rx="6" fill={`url(#${id})`} />
      <rect x="5.5" y="5.5" width="13" height="13" rx="3.8" fill="none" stroke="#fff" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="3.1" fill="none" stroke="#fff" strokeWidth="1.6" />
      <circle cx="15.9" cy="8.1" r=".95" fill="#fff" />
    </svg>
  );
};

/** WhatsApp brand mark: green circle with the speech-bubble handset. */
export const WhatsAppLogo = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <circle cx="12" cy="12" r="12" fill="#25d366" />
    <path
      fill="none"
      stroke="#fff"
      strokeWidth="1.5"
      strokeLinejoin="round"
      d="M6.4 17.6l.8-2.8a6 6 0 1 1 2.3 2.1Z"
    />
    <path
      fill="#fff"
      d="M10.1 8.9c.2-.4.5-.4.7-.3l.6 1.3c.1.2 0 .4-.1.5l-.4.5c.4.8 1.1 1.5 1.9 1.9l.5-.5c.1-.1.3-.2.5-.1l1.2.6c.2.1.2.4.1.7-.3.7-1 1-1.6.9-1.9-.4-3.6-2-4-4-.1-.6.2-1.2.6-1.5Z"
    />
  </svg>
);

/** VK brand mark: blue rounded square with the wordmark glyph. */
export const VkLogo = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <rect width="24" height="24" rx="6" fill="#0077ff" />
    <path
      fill="#fff"
      d="M12.8 17.2c-5.2 0-8.2-3.6-8.3-9.5h2.6c.1 4.4 2 6.2 3.5 6.6V7.7H13v3.8c1.5-.2 3-1.9 3.6-3.8h2.4c-.4 2.3-2.1 4-3.3 4.7 1.2.6 3.1 2 3.8 4.8h-2.7c-.6-1.8-2-3.2-3.8-3.4v3.4h-.2Z"
    />
  </svg>
);

/** Telegram brand mark: blue circle with paper plane. */
export const TelegramLogo = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <circle cx="12" cy="12" r="12" fill="#2aabee" />
    <path
      fill="#fff"
      d="M5.4 11.7c3.5-1.5 5.8-2.5 7-3 3.3-1.4 4-1.6 4.5-1.6.1 0 .3 0 .5.1l.1.4v.6c-.2 2-1 6.9-1.5 9.1-.2.9-.6 1.3-1 1.3-.9.1-1.5-.6-2.4-1.1l-2.3-1.6c-1-.7-.3-1 .2-1.6.1-.2 2.8-2.6 2.8-2.8v-.2h-.3c-.1 0-1.8 1.1-5 3.3-.5.3-.9.5-1.3.5-.4 0-1.2-.2-1.8-.4-.7-.2-1.3-.4-1.2-.8 0-.2.3-.4.9-.6Z"
    />
  </svg>
);
