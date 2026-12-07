import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { Product } from '../../types';
import { formatPrice, getDiscountPercentage, cn } from '../../utils/format';
import { useCartStore } from '../../store/useCartStore';
import { useWishlistStore } from '../../store/useWishlistStore';
import { useToastStore } from '../../store/useToastStore';

interface ProductCardProps {
  product: Product;
  layout?: 'grid' | 'list';
}

export function ProductCard({ product, layout = 'grid' }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem);
  const openDrawer = useCartStore((s) => s.openDrawer);
  const toggleWishlist = useWishlistStore((s) => s.toggleWishlist);
  const isWishlisted = useWishlistStore((s) =>
    s.items.some((item) => item.id === product.id)
  );
  const showToast = useToastStore((s) => s.showToast);

  const discount = getDiscountPercentage(product.price, product.originalPrice);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const defaultVariant = product.variants?.[0]?.options[0];
    addItem(product, 1, defaultVariant);
    showToast({
      type: 'success',
      title: 'Added to Bag',
      description: product.name,
    });
    openDrawer();
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const added = toggleWishlist(product);
    showToast({
      type: added ? 'success' : 'info',
      title: added ? 'Saved to Wishlist' : 'Removed from Wishlist',
      description: product.name,
    });
  };

  if (layout === 'list') {
    return (
      <motion.article
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="group flex flex-col sm:flex-row gap-5 rounded-2xl border border-[#e6e6e2] bg-white p-4 transition-shadow duration-300 hover:shadow-[0_12px_32px_rgba(20,20,19,0.06)]"
      >
        <Link
          to={`/product/${product.slug}`}
          className="relative aspect-[4/3] sm:w-56 shrink-0 overflow-hidden rounded-xl bg-[#f7f7f5]"
        >
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {discount > 0 && (
            <span className="absolute left-3 top-3 rounded-full bg-[#b85d3b] px-2.5 py-1 text-[11px] font-semibold text-white">
              -{discount}%
            </span>
          )}
        </Link>

        <div className="flex flex-1 flex-col justify-between py-1">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium uppercase tracking-wider text-[#6b6b66]">
                {product.brand} · {product.categoryName}
              </span>
              <div className="flex items-center gap-1 text-xs font-medium text-[#141413]">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                <span>{product.rating.toFixed(1)}</span>
                <span className="text-[#9b9b95]">({product.reviewCount})</span>
              </div>
            </div>
            <Link to={`/product/${product.slug}`}>
              <h3 className="mt-1.5 font-display text-lg font-semibold text-[#141413] group-hover:underline decoration-1 underline-offset-4">
                {product.name}
              </h3>
            </Link>
            <p className="mt-1.5 text-sm text-[#6b6b66] line-clamp-2">
              {product.shortDescription}
            </p>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#ededeb]">
            <div className="flex items-baseline gap-2 tabular-nums">
              <span className="text-lg font-bold text-[#141413]">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-[#9b9b95] line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleToggleWishlist}
                aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                className={cn(
                  'flex h-10 w-10 items-center justify-center rounded-full border transition-colors cursor-pointer',
                  isWishlisted
                    ? 'border-rose-200 bg-rose-50 text-rose-600'
                    : 'border-[#e6e6e2] bg-white text-[#141413] hover:bg-[#f7f7f5]'
                )}
              >
                <Heart className={cn('h-4 w-4', isWishlisted && 'fill-current')} />
              </button>
              <button
                type="button"
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className="inline-flex h-10 items-center gap-2 rounded-full bg-[#141413] px-5 text-xs font-semibold text-white transition-all hover:bg-[#2a2a28] active:scale-[0.98] disabled:opacity-50 cursor-pointer"
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                {product.inStock ? 'Add to Bag' : 'Out of Stock'}
              </button>
            </div>
          </div>
        </div>
      </motion.article>
    );
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="group flex flex-col rounded-2xl border border-[#ededeb] bg-white p-3 transition-all duration-300 hover:border-[#d6d6d0] hover:shadow-[0_14px_34px_rgba(20,20,19,0.06)]"
    >
      <Link
        to={`/product/${product.slug}`}
        className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#f7f7f5]"
      >
        <img
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />

        {/* Badges */}
        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {discount > 0 && (
            <span className="inline-flex w-fit items-center rounded-full bg-[#b85d3b] px-2.5 py-1 text-[11px] font-semibold tracking-wide text-white shadow-sm">
              -{discount}%
            </span>
          )}
          {product.badge && discount === 0 && (
            <span className="inline-flex w-fit items-center rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-[#141413] backdrop-blur-md shadow-sm">
              {product.badge}
            </span>
          )}
        </div>

        {/* Wishlist button */}
        <button
          type="button"
          onClick={handleToggleWishlist}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          className={cn(
            'absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-md transition-all duration-200 cursor-pointer',
            isWishlisted
              ? 'bg-rose-500 text-white shadow-sm'
              : 'bg-white/85 text-[#141413] hover:bg-white shadow-sm'
          )}
        >
          <Heart className={cn('h-4 w-4', isWishlisted && 'fill-current')} />
        </button>

        {/* Quick Add Overlay */}
        <div className="absolute inset-x-3 bottom-3 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-[#141413]/95 py-2.5 text-xs font-semibold text-white backdrop-blur-md transition-colors hover:bg-[#141413] cursor-pointer"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            {product.inStock ? 'Quick Add' : 'Sold Out'}
          </button>
        </div>
      </Link>

      <div className="flex flex-1 flex-col justify-between px-1 pt-3.5 pb-1">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-medium uppercase tracking-wider text-[#6b6b66]">
              {product.brand}
            </span>
            <div className="flex items-center gap-1 text-xs font-medium text-[#141413]">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              <span>{product.rating.toFixed(1)}</span>
              <span className="text-[#9b9b95]">({product.reviewCount})</span>
            </div>
          </div>
          <Link to={`/product/${product.slug}`}>
            <h3 className="mt-1 font-display text-sm sm:text-[15px] font-semibold leading-snug text-[#141413] line-clamp-1 group-hover:underline decoration-1 underline-offset-4">
              {product.name}
            </h3>
          </Link>
        </div>

        <div className="mt-2.5 flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-2 tabular-nums">
            <span className="text-base font-bold text-[#141413]">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-[#9b9b95] line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={handleAddToCart}
            aria-label={`Add ${product.name} to bag`}
            className="flex sm:hidden h-8 w-8 items-center justify-center rounded-full bg-[#141413] text-white"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
