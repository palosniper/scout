export function ScoutLogo({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="flex-shrink-0"
    >
      <defs>
        <linearGradient id="scoutGrad" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop stopColor="#7C3AED" />
          <stop offset="1" stopColor="#2563EB" />
        </linearGradient>
      </defs>
      {/* Rounded square base */}
      <rect width="32" height="32" rx="9" fill="url(#scoutGrad)" />
      {/* Dollar sign */}
      <path
        d="M16 6.5V25.5"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M20 11.2C20 9.2 18.2 8 16 8C13.8 8 12 9.2 12 11.2C12 13.2 13.8 14.2 16 14.8C18.2 15.4 20 16.4 20 18.6C20 20.8 18.2 22 16 22C13.8 22 12 20.8 12 18.6"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
