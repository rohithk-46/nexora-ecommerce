import { Link } from 'react-router-dom';
import { cn } from '../../utils/format';

interface LogoProps {
  className?: string;
  inverted?: boolean;
}

export function Logo({ className, inverted = false }: LogoProps) {
  return (
    <Link
      to="/"
      className={cn(
        'inline-flex items-center gap-2 sm:gap-2.5 group focus:outline-none shrink-0',
        className
      )}
      aria-label="NEXORA Home"
    >
      <span
        className={cn(
          'flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg border transition-transform duration-300 group-hover:scale-105',
          inverted
            ? 'border-white/20 bg-white text-[#141413]'
            : 'border-[#141413] bg-[#141413] text-white'
        )}
      >
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M5 19V5L19 19V5"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span
        className={cn(
          'font-display text-base sm:text-xl font-bold tracking-[0.14em] sm:tracking-[0.18em] uppercase',
          inverted ? 'text-white' : 'text-[#141413]'
        )}
      >
        NEXORA
      </span>
    </Link>
  );
}
