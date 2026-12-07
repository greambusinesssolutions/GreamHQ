// The official GREAM logo (brand system v1.0, 01 - Brand Identity/Logo: GREAM_Logo_Primary_Green.svg and
// GREAM_Logo_Reverse_OnGreen.svg), drawn inline with the same shapes, sizes and spacing. The files set the
// wordmark as live text in Instrument Serif and IBM Plex Mono; inline, it uses the site's self-hosted fonts,
// so it renders in the brand typefaces instead of a fallback. The viewBox trims the file's outer clear space.
export default function Logo({ variant = "primary", className }: { variant?: "primary" | "reverse"; className?: string }) {
  const bars = variant === "reverse" ? "var(--mist)" : "var(--green)";
  const word = variant === "reverse" ? "var(--mist)" : "var(--green)";
  const line = variant === "reverse" ? "var(--text-on-dark)" : "var(--text-muted)";
  return (
    <svg className={className} viewBox="20 26 290 76" role="img" aria-label="GREAM Business Solutions">
      <rect x="24" y="30" width="30" height="13.85" rx="2.31" fill={bars} />
      <rect x="24" y="53.08" width="45.6" height="13.85" rx="2.31" fill={bars} />
      <rect x="24" y="76.15" width="60" height="13.85" rx="2.31" fill="var(--action)" />
      <text x="104" y="74" fontFamily="var(--font-display)" fontSize="64" letterSpacing="4.5" fill={word}>GREAM</text>
      <text x="106" y="96" fontFamily="var(--font-mono)" fontSize="12.5" fontWeight="500" letterSpacing="3.2" fill={line}>BUSINESS SOLUTIONS</text>
    </svg>
  );
}
