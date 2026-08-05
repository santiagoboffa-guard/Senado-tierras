import { cn } from "@/lib/utils";

/** Mural geométrico decorativo (arcos, franjas, círculos) — estilo tecnópolis / bicentenario. */
export function MuralGeometrico({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 700"
      preserveAspectRatio="xMidYMid slice"
      className={cn("pointer-events-none absolute inset-0 size-full", className)}
      aria-hidden
    >
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#74ACDF" />
          <stop offset="45%" stopColor="#9FCAE9" />
          <stop offset="100%" stopColor="#E8F4FC" />
        </linearGradient>
      </defs>
      <rect width="1200" height="700" fill="url(#sky)" />

      {/* Franjas diagonales tipo mural */}
      <g opacity="0.22">
        <path d="M-80 120 L420 -40 L520 40 L20 200 Z" fill="#0B3D91" />
        <path d="M200 0 L780 -80 L860 20 L280 100 Z" fill="#FFFFFF" />
        <path d="M900 0 L1300 80 L1300 160 L860 60 Z" fill="#0B3D91" />
        <path d="M-40 520 L380 380 L440 460 L20 620 Z" fill="#F5C518" />
        <path d="M700 560 L1280 420 L1300 500 L760 660 Z" fill="#0B3D91" />
      </g>

      {/* Arcos concéntricos */}
      <g fill="none" stroke="#0B3D91" strokeWidth="10" opacity="0.14">
        <circle cx="180" cy="560" r="160" />
        <circle cx="180" cy="560" r="120" />
        <circle cx="180" cy="560" r="80" />
      </g>
      <g fill="none" stroke="#FFFFFF" strokeWidth="8" opacity="0.28">
        <circle cx="1040" cy="120" r="140" />
        <circle cx="1040" cy="120" r="100" />
      </g>

      {/* Círculos sólidos */}
      <circle cx="980" cy="520" r="48" fill="#F5C518" opacity="0.85" />
      <circle cx="1040" cy="560" r="22" fill="#0B3D91" opacity="0.7" />
      <circle cx="90" cy="90" r="28" fill="#FFD100" opacity="0.9" />
      <circle cx="140" cy="130" r="12" fill="#0B3D91" opacity="0.55" />

      {/* Bloques “hormigón / INVAP” */}
      <rect x="520" y="40" width="90" height="90" rx="4" fill="#FFFFFF" opacity="0.25" />
      <rect x="620" y="70" width="54" height="54" rx="4" fill="#0B3D91" opacity="0.18" />
      <rect x="40" y="300" width="70" height="140" rx="4" fill="#FFFFFF" opacity="0.18" />
    </svg>
  );
}
