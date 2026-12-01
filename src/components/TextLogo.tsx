interface TextLogoProps {
  className?: string;
}

/**
 * Text-only wordmark "s / One".
 * Deliberately contains no symbol or "S" mark, so it cannot be confused
 * with the protected Sparkasse logo.
 */
export function TextLogo({ className = 'text-[26px]' }: TextLogoProps) {
  return (
    <span
      role="img"
      aria-label="s / One"
      className={`inline-flex items-baseline font-semibold tracking-[-0.03em] leading-none text-white select-none ${className}`}
    >
      <span aria-hidden="true">s</span>
      <span
        aria-hidden="true"
        className="mx-[0.18em] font-light bg-gradient-to-b from-[#FF9F0A] via-[#FF2D92] to-[#7A3CFF] bg-clip-text text-transparent"
      >
        /
      </span>
      <span aria-hidden="true">One</span>
    </span>
  );
}
