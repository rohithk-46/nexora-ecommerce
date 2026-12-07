import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Search, X } from 'lucide-react';
import { productService } from '../../services/productService';
import { CATEGORIES } from '../../data/categories';
import { formatPrice } from '../../utils/format';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchOverlay({ isOpen, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const suggestions = productService.getSearchSuggestions(query, 5);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 80);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    onClose();
    if (trimmed) {
      navigate(`/shop?search=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/shop');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/35 backdrop-blur-xs"
          />
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-x-0 top-0 z-50 border-b border-[#e6e6e2] bg-white shadow-xl"
          >
            <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6">
              <form onSubmit={handleSubmit} className="relative flex items-center">
                <Search className="pointer-events-none absolute left-4 h-5 w-5 text-[#6b6b66]" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search headphones, merino wool, travertine lamp, or brands..."
                  className="h-13 w-full rounded-full border border-[#e6e6e2] bg-[#f7f7f5] pl-12 pr-24 text-sm sm:text-base text-[#141413] placeholder:text-[#9b9b95] focus:border-[#141413] focus:bg-white focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                    className="absolute right-14 rounded-full p-1.5 text-[#6b6b66] hover:bg-[#ededeb] hover:text-[#141413] cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close search"
                  className="ml-3 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#e6e6e2] text-[#141413] hover:bg-[#f7f7f5] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </form>

              {/* Suggestions or Popular Categories */}
              <div className="mt-5">
                {query.trim() ? (
                  <div>
                    <div className="mb-3 flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#6b6b66]">
                        Instant Results
                      </span>
                      {suggestions.length > 0 && (
                        <button
                          type="button"
                          onClick={handleSubmit}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#141413] hover:underline cursor-pointer"
                        >
                          View all results <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>

                    {suggestions.length > 0 ? (
                      <div className="divide-y divide-[#ededeb]">
                        {suggestions.map((product) => (
                          <button
                            key={product.id}
                            type="button"
                            onClick={() => {
                              onClose();
                              navigate(`/product/${product.slug}`);
                            }}
                            className="flex w-full items-center gap-4 py-2.5 text-left transition-colors hover:bg-[#f7f7f5] rounded-xl px-2 cursor-pointer"
                          >
                            <img
                              src={product.images[0]}
                              alt={product.name}
                              className="h-12 w-12 rounded-lg object-cover bg-[#f7f7f5]"
                            />
                            <div className="flex-1 min-w-0">
                              <p className="truncate text-sm font-semibold text-[#141413]">
                                {product.name}
                              </p>
                              <p className="text-xs text-[#6b6b66]">
                                {product.brand} · {product.categoryName}
                              </p>
                            </div>
                            <span className="text-sm font-bold tabular-nums text-[#141413]">
                              {formatPrice(product.price)}
                            </span>
                          </button>
                        ))}
                      </div>
                    ) : (
                      <div className="rounded-2xl bg-[#f7f7f5] py-8 text-center">
                        <p className="text-sm font-medium text-[#141413]">
                          No products matching "{query}"
                        </p>
                        <p className="mt-1 text-xs text-[#6b6b66]">
                          Try searching for a category like Electronics, Fashion, or Beauty.
                        </p>
                      </div>
                    )}
                  </div>
                ) : (
                  <div>
                    <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#6b6b66]">
                      Explore Categories
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {CATEGORIES.map((cat) => (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => {
                            onClose();
                            navigate(`/shop?category=${cat.slug}`);
                          }}
                          className="rounded-full border border-[#e6e6e2] bg-[#f7f7f5] px-4 py-2 text-xs font-medium text-[#141413] transition-colors hover:border-[#141413] hover:bg-white cursor-pointer"
                        >
                          {cat.name}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
