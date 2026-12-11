interface ConceptBadgeProps {
  className?: string;
}

/** Small label shown on every screen and overlay of the prototype. */
export function ConceptBadge({ className = '' }: ConceptBadgeProps) {
  return (
    <span
      className={`inline-flex items-center text-[11px] font-semibold px-2.5 py-0.5 rounded-full glass-inset text-[var(--label-2)] whitespace-nowrap ${className}`}
    >
      Konzept · Beispieldaten
    </span>
  );
}
