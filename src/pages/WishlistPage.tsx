import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { useWishlistStore } from '../store/useWishlistStore';
import { useCartStore } from '../store/useCartStore';
import { useToastStore } from '../store/useToastStore';
import { formatPrice } from '../utils/format';

export function WishlistPage() {
  const { items, removeFromWishlist, clearWishlist } = useWishlistStore();
  const addItem = useCartStore((s) => s.addItem);
  const openDrawer = useCartStore((s) => s.openDrawer);
  const showToast = useToastStore((s) => s.showToast);

  const handleMoveToCart = (productId: string) => {
    const product = items.find((p) => p.id === productId);
    if (!product) return;
    addItem(product, 1, product.variants?.[0]?.options[0]);
    removeFromWishlist(product.id);
    showToast({
      type: 'success',
      title: 'Moved to Bag',
      description: product.name,
    });
    openDrawer();
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 border-b border-[#ededeb] pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#6b6b66]">
            Saved Collection
          </p>
          <h1 className="mt-1.5 font-display text-3xl font-bold text-[#141413]">
            Your Wishlist ({items.length})
          </h1>
        </div>
        {items.length > 0 && (
          <button
            type="button"
            onClick={clearWishlist}
            className="text-xs font-semibold text-[#6b6b66] hover:text-[#141413] underline underline-offset-4 cursor-pointer"
          >
            Clear Wishlist
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="mt-12 flex flex-col items-center justify-center rounded-3xl border border-dashed border-[#e6e6e2] bg-[#fafaf9] py-20 px-6 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#6b6b66] shadow-xs">
            <Heart className="h-7 w-7" />
          </div>
          <h2 className="mt-4 font-display text-xl font-semibold text-[#141413]">
            Your wishlist is empty
          </h2>
          <p className="mt-2 max-w-sm text-sm text-[#6b6b66]">
            Save your favorite electronics, apparel, and home objects to revisit anytime.
          </p>
          <Link
            to="/shop"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#141413] px-6 py-3 text-sm font-semibold text-white hover:bg-[#2a2a28]"
          >
            Explore Catalogue
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((product) => (
            <div
              key={product.id}
              className="flex flex-col rounded-2xl border border-[#ededeb] bg-white p-3"
            >
              <Link
                to={`/product/${product.slug}`}
                className="relative aspect-[4/5] overflow-hidden rounded-xl bg-[#f7f7f5]"
              >
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    removeFromWishlist(product.id);
                    showToast({
                      type: 'info',
                      title: 'Removed from Wishlist',
                      description: product.name,
                    });
                  }}
                  aria-label="Remove from wishlist"
                  className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#6b6b66] hover:text-rose-600 shadow-sm cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </Link>

              <div className="flex flex-1 flex-col justify-between px-1 pt-3.5 pb-1">
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-wider text-[#6b6b66]">
                    {product.brand}
                  </p>
                  <Link to={`/product/${product.slug}`}>
                    <h3 className="mt-1 font-display text-sm font-semibold text-[#141413] line-clamp-1 hover:underline">
                      {product.name}
                    </h3>
                  </Link>
                  <p className="mt-1.5 text-base font-bold tabular-nums text-[#141413]">
                    {formatPrice(product.price)}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleMoveToCart(product.id)}
                  className="mt-4 flex h-10 w-full items-center justify-center gap-2 rounded-full bg-[#141413] text-xs font-semibold text-white transition-colors hover:bg-[#2a2a28] cursor-pointer"
                >
                  <ShoppingBag className="h-3.5 w-3.5" />
                  Move to Bag
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
