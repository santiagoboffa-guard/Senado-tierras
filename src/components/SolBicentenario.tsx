import { cn } from "@/lib/utils";

type Props = {
  className?: string;
  decorative?: boolean;
};

/** Sol concéntrico original inspirado en la estética Bicentenario (no logo oficial). */
export function SolBicentenario({ className, decorative = true }: Props) {
  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("overflow-visible", className)}
      aria-hidden={decorative}
      role={decorative ? undefined : "img"}
    >
      {!decorative && <title>Sol concéntrico</title>}
      <defs>
        <radialGradient id="solCore" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE566" />
          <stop offset="55%" stopColor="#FFD100" />
          <stop offset="100%" stopColor="#F5C518" />
        </radialGradient>
      </defs>

      {/* Anillo exterior ondulado */}
      <path
        d="M120 12c18 12 32 12 50 0 6 18 20 28 38 30-4 18 2 34 12 48-16 10-20 26-14 44-18 4-30 16-34 34-18-10-34-8-50 4-10-16-26-24-44-20-4-18-16-30-34-36 8-18 4-34-6-50 18-6 30-18 34-36 16 8 34 6 52 0z"
        fill="#6EB5E0"
      />
      <path
        d="M120 28c14 10 25 10 39 0 5 14 15 22 30 24-3 14 1 26 9 38-13 8-16 20-11 34-14 3-24 13-27 27-14-8-26-6-39 3-8-12-20-18-34-16-3-14-13-24-27-28 6-14 3-26-5-38 14-4 24-14 27-28 13 6 26 4 38 0z"
        fill="#4A9FD8"
      />
      <path
        d="M120 48c11 8 19 8 30 0 3 11 12 17 23 19-3 11 1 20 7 29-10 6-12 16-9 26-11 2-18 10-21 20-11-6-20-5-30 2-6-9-16-14-26-12-2-11-10-18-21-21 5-11 3-20-4-29 11-3 18-11 21-22 10 5 20 3 30 0z"
        fill="#0B3D91"
        opacity="0.55"
      />
      <circle cx="120" cy="120" r="46" fill="url(#solCore)" />
      <circle cx="120" cy="120" r="32" fill="#FFD100" opacity="0.55" />
      <circle cx="120" cy="120" r="18" fill="#FFF3A0" />
    </svg>
  );
}
