export function Spinner({ className = "" }: { className?: string }) {
  return (
    <span
      role="status"
      aria-label="Carregando"
      className={`inline-block h-8 w-8 animate-spin rounded-full border-2 border-white/20 border-t-mint ${className}`}
    />
  );
}
