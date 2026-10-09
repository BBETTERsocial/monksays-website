/** Custom manufacturing icons — clearer than generic Lucide defaults */

type IconProps = { className?: string };

export function SoftgelIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden
    >
      <path
        d="M8.2 4.8c-2.4 2.4-2.4 6.3 0 8.7l2.3 2.3c2.4 2.4 6.3 2.4 8.7 0 2.4-2.4 2.4-6.3 0-8.7L17 4.8c-2.4-2.4-6.4-2.4-8.8 0Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M9.4 14.2 14.2 9.4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function HardCapsuleIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden
    >
      <rect
        x="7"
        y="3.5"
        width="10"
        height="17"
        rx="5"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M7 12h10"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M9.2 8.2h5.6"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.55"
      />
    </svg>
  );
}

export function PowderIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden
    >
      <path
        d="M7 9.5h10l1.2 10.2a1.4 1.4 0 0 1-1.4 1.6H7.2a1.4 1.4 0 0 1-1.4-1.6L7 9.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M9 9.5V7.8A3 3 0 0 1 12 4.8v0a3 3 0 0 1 3 3V9.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="10.2" cy="14.2" r="0.7" fill="currentColor" />
      <circle cx="13.5" cy="15.4" r="0.7" fill="currentColor" />
      <circle cx="11.8" cy="17.2" r="0.7" fill="currentColor" />
    </svg>
  );
}

export function OilIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden
    >
      <path
        d="M12 3.5c0 0-4.8 5.2-4.8 9.1a4.8 4.8 0 1 0 9.6 0c0-3.9-4.8-9.1-4.8-9.1Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M12 14.2v3.2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.55"
      />
    </svg>
  );
}
