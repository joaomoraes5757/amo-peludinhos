// Divisória em onda entre seções. "cor" é a cor da seção que a onda introduz.
export default function Onda({
  cor,
  inverte = false,
  className = "",
}: {
  cor: string;
  inverte?: boolean;
  className?: string;
}) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      className={`block h-8 w-full sm:h-14 ${inverte ? "rotate-180" : ""} ${className}`}
      fill={cor}
    >
      <path d="M0 40 C 220 90 440 0 720 38 S 1200 80 1440 28 V80 H0 Z" />
    </svg>
  );
}
