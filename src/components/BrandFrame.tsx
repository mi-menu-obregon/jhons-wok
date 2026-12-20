export function BrandFrame() {
  return (
    <>
      <svg
        className="pointer-events-none fixed inset-0 h-full w-full opacity-35"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id="seigaiha-waves"
            width="80"
            height="40"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="40" cy="40" r="36" fill="none" stroke="#93000C" strokeWidth="1.5" />
            <circle cx="40" cy="40" r="28" fill="none" stroke="#93000C" strokeWidth="1.5" />
            <circle cx="40" cy="40" r="20" fill="none" stroke="#93000C" strokeWidth="1.5" />
            <circle cx="40" cy="40" r="12" fill="none" stroke="#93000C" strokeWidth="1.5" />
            <circle cx="0" cy="20" r="36" fill="none" stroke="#93000C" strokeWidth="1.5" />
            <circle cx="0" cy="20" r="28" fill="none" stroke="#93000C" strokeWidth="1.5" />
            <circle cx="0" cy="20" r="20" fill="none" stroke="#93000C" strokeWidth="1.5" />
            <circle cx="0" cy="20" r="12" fill="none" stroke="#93000C" strokeWidth="1.5" />
            <circle cx="80" cy="20" r="36" fill="none" stroke="#93000C" strokeWidth="1.5" />
            <circle cx="80" cy="20" r="28" fill="none" stroke="#93000C" strokeWidth="1.5" />
            <circle cx="80" cy="20" r="20" fill="none" stroke="#93000C" strokeWidth="1.5" />
            <circle cx="80" cy="20" r="12" fill="none" stroke="#93000C" strokeWidth="1.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#seigaiha-waves)" />
      </svg>

      <svg
        className="pointer-events-none absolute top-4 left-4 w-12 h-12 text-crisp-white z-10"
        viewBox="0 0 64 64"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        aria-hidden="true"
      >
        <path d="M4 4h48v16H20v24H4V4zm16 16h16v16H20V20zm-8 24h24v16H12V44z" />
      </svg>
      <svg
        className="pointer-events-none absolute top-4 right-4 w-12 h-12 text-crisp-white z-10 -scale-x-100"
        viewBox="0 0 64 64"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        aria-hidden="true"
      >
        <path d="M4 4h48v16H20v24H4V4zm16 16h16v16H20V20zm-8 24h24v16H12V44z" />
      </svg>
      <svg
        className="pointer-events-none absolute bottom-4 left-4 w-12 h-12 text-crisp-white z-10 -scale-y-100"
        viewBox="0 0 64 64"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        aria-hidden="true"
      >
        <path d="M4 4h48v16H20v24H4V4zm16 16h16v16H20V20zm-8 24h24v16H12V44z" />
      </svg>
      <svg
        className="pointer-events-none absolute bottom-4 right-4 w-12 h-12 text-crisp-white z-10 -scale-x-100 -scale-y-100"
        viewBox="0 0 64 64"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        aria-hidden="true"
      >
        <path d="M4 4h48v16H20v24H4V4zm16 16h16v16H20V20zm-8 24h24v16H12V44z" />
      </svg>
    </>
  );
}
