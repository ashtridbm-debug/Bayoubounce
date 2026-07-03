type IconProps = { className?: string };

const base = "w-full h-full";

function Svg({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className ?? base}
      aria-hidden
    >
      {children}
    </svg>
  );
}

// House — Bounce Houses
export function HouseIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M3 12 12 3l9 9" />
      <path d="M5 10v10a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V10" />
    </Svg>
  );
}

// Waves — Wet/Dry Slides
export function WavesIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M2 6c.7 0 1.3-.4 2-1c.6.6 1.3 1 2 1s1.3-.4 2-1c.6.6 1.3 1 2 1s1.3-.4 2-1c.6.6 1.3 1 2 1s1.3-.4 2-1c.6.6 1.3 1 2 1s1.3-.4 2-1c.6.6 1.3 1 2 1" />
      <path d="M2 12c.7 0 1.3-.4 2-1c.6.6 1.3 1 2 1s1.3-.4 2-1c.6.6 1.3 1 2 1s1.3-.4 2-1c.6.6 1.3 1 2 1s1.3-.4 2-1c.6.6 1.3 1 2 1s1.3-.4 2-1c.6.6 1.3 1 2 1" />
      <path d="M2 18c.7 0 1.3-.4 2-1c.6.6 1.3 1 2 1s1.3-.4 2-1c.6.6 1.3 1 2 1s1.3-.4 2-1c.6.6 1.3 1 2 1s1.3-.4 2-1c.6.6 1.3 1 2 1s1.3-.4 2-1c.6.6 1.3 1 2 1" />
    </Svg>
  );
}

// Sparkles — Combos / Brand-new
export function SparklesIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9L12 3z" />
      <path d="M19 14l.95 2.3L22 17l-2.05.7L19 20l-.95-2.3L16 17l2.05-.7L19 14z" />
      <path d="M5 14l.95 2.3L8 17l-2.05.7L5 20l-.95-2.3L2 17l2.05-.7L5 14z" />
    </Svg>
  );
}

// Flag — Obstacle Course (checkered look via two stripes)
export function FlagIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M4 22V4c4-2 8 2 12 0c4-2 4 0 4 0v10c-4 2-8-2-12 0c-2 1-4 0-4 0" />
      <line x1="4" y1="22" x2="4" y2="15" />
    </Svg>
  );
}

// Target — Interactive Games
export function TargetIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </Svg>
  );
}

// Zap — Plug-and-bounce
export function ZapIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </Svg>
  );
}

// Cloud-rain — Rain or shine
export function CloudRainIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M20 16.2A4.5 4.5 0 0 0 17.5 8h-1.8A7 7 0 1 0 4 14.9" />
      <line x1="8" y1="19" x2="8" y2="21" />
      <line x1="12" y1="19" x2="12" y2="21" />
      <line x1="16" y1="19" x2="16" y2="21" />
    </Svg>
  );
}

// Users — Adults welcome
export function UsersIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </Svg>
  );
}

// Plug — Generators
export function PlugIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M12 22v-5" />
      <path d="M9 8V2" />
      <path d="M15 8V2" />
      <path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z" />
    </Svg>
  );
}

// Droplets — Hose
export function DropletsIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M7 16.3c2.2 0 4-1.83 4-4.05c0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z" />
      <path d="M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97" />
    </Svg>
  );
}

// Phone
export function PhoneIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </Svg>
  );
}

// Star (filled) — Rating
export function StarIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className ?? base}
      aria-hidden
    >
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

// Mail
export function MailIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </Svg>
  );
}

// Chevron down
export function ChevronDownIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <polyline points="6 9 12 15 18 9" />
    </Svg>
  );
}

// Camera
export function CameraIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
      <circle cx="12" cy="13" r="4" />
    </Svg>
  );
}
