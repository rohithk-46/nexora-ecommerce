import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export function NotFoundPage() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="text-xs font-semibold uppercase tracking-widest text-[#b85d3b]">
        404
      </p>
      <h1 className="mt-2 font-display text-3xl font-bold text-[#141413]">
        Page Not Found
      </h1>
      <p className="mt-2 text-sm text-[#6b6b66]">
        The page you requested could not be found. Explore our curated collections instead.
      </p>
      <Link
        to="/"
        className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#141413] px-7 py-3 text-sm font-semibold text-white hover:bg-[#2a2a28]"
      >
        Return Home
        <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}
