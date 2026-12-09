// Sigla: un vârf de munte stilizat, monocrom (ia culoarea textului).
export function Logo({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden className="text-fg">
      <path d="M4 40 L19 13 L26 25 L31 18 L44 40 Z" fill="currentColor" />
      <path d="M19 13 L23.5 21 L20 19.6 L16.6 22.4 Z" fill="var(--panel)" opacity="0.9" />
    </svg>
  );
}
