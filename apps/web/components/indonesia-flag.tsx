export function IndonesiaFlag({ className = "" }: { className?: string }) {
  return (
    <svg
      width="16"
      height="12"
      viewBox="0 0 16 12"
      role="img"
      aria-label="Indonesia flag"
      className={`inline-block rounded-[2px] ring-1 ring-white/20 ${className}`}
    >
      <rect width="16" height="6" fill="#E70011" />
      <rect y="6" width="16" height="6" fill="#FFFFFF" />
    </svg>
  );
}
