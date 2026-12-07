import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  Check,
  ChevronRight,
  Heart,
  Minus,
  Plus,
  RefreshCw,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from 'lucide-react';
import { productService } from '../services/productService';
import { ProductReview } from '../types';
import { formatPrice, getDiscountPercentage, cn } from '../utils/format';
import { useCartStore } from '../store/useCartStore';
import { useWishlistStore } from '../store/useWishlistStore';
import { useToastStore } from '../store/useToastStore';
import { ProductCard } from '../components/products/ProductCard';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const product = slug ? productService.getProductBySlug(slug) : undefined;

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState<string | undefined>(undefined);
  const [quantity, setQuantity] = useState(1);
  const [localReviews, setLocalReviews] = useState<ProductReview[]>([]);
  const [reviewName, setReviewName] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [reviewRating, setReviewRating] = useState(5);

  const addItem = useCartStore((s) => s.addItem);
  const openDrawer = useCartStore((s) => s.openDrawer);
  const toggleWishlist = useWishlistStore((s) => s.toggleWishlist);
  const isWishlisted = useWishlistStore((s) =>
    product ? s.items.some((item) => item.id === product.id) : false
  );
  const showToast = useToastStore((s) => s.showToast);

  useEffect(() => {
    if (product) {
      setSelectedImage(0);
      setQuantity(1);
      setSelectedVariant(product.variants?.[0]?.options[0]);
      setLocalReviews(product.reviews);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="font-display text-3xl font-bold text-[#141413]">
          Product Not Found
        </h1>
        <p className="mt-2 text-sm text-[#6b6b66]">
          The item you are looking for may have moved or is no longer available.
        </p>
        <Link
          to="/shop"
          className="mt-6 inline-flex rounded-full bg-[#141413] px-6 py-3 text-sm font-semibold text-white"
        >
          Back to Shop
        </Link>
      </div>
    );
  }

  const discount = getDiscountPercentage(product.price, product.originalPrice);
  const relatedProducts = productService.getRelatedProducts(product, 4);

  const handleAddToCart = () => {
    addItem(product, quantity, selectedVariant);
    showToast({
      type: 'success',
      title: 'Added to Bag',
      description: `${quantity} × ${product.name}`,
    });
    openDrawer();
  };

  const handleBuyNow = () => {
    addItem(product, quantity, selectedVariant);
    navigate('/checkout');
  };

  const handleToggleWishlist = () => {
    const added = toggleWishlist(product);
    showToast({
      type: added ? 'success' : 'info',
      title: added ? 'Saved to Wishlist' : 'Removed from Wishlist',
      description: product.name,
    });
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewName.trim() || !reviewComment.trim()) {
      showToast({
        type: 'error',
        title: 'Incomplete review',
        description: 'Please enter your name and review comment.',
      });
      return;
    }
    const newRev: ProductReview = {
      id: `rev-${Date.now()}`,
      author: reviewName.trim(),
      rating: reviewRating,
      date: new Date().toISOString().split('T')[0],
      title: 'Verified Customer Review',
      comment: reviewComment.trim(),
      verified: true,
    };
    setLocalReviews((prev) => [newRev, ...prev]);
    setReviewName('');
    setReviewComment('');
    showToast({
      type: 'success',
      title: 'Thank you for your review',
    });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs text-[#6b6b66]">
        <Link to="/" className="hover:text-[#141413]">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link to={`/shop?category=${product.category}`} className="hover:text-[#141413]">
          {product.categoryName}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="truncate font-medium text-[#141413]">{product.name}</span>
      </nav>

      {/* Main Product Grid */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Left: Gallery */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-[#f7f7f5]">
            <img
              src={product.images[selectedImage] || product.images[0]}
              alt={product.name}
              className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
            />
            {discount > 0 && (
              <span className="absolute left-5 top-5 rounded-full bg-[#b85d3b] px-3.5 py-1.5 text-xs font-semibold text-white">
                Save {discount}%
              </span>
            )}
          </div>

          {product.images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-1">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedImage(idx)}
                  className={cn(
                    'h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 transition-all cursor-pointer bg-[#f7f7f5]',
                    selectedImage === idx
                      ? 'border-[#141413]'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  )}
                >
                  <img
                    src={img}
                    alt={`${product.name} view ${idx + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Info & Actions */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#6b6b66]">
              {product.brand}
            </p>
            <h1 className="mt-1.5 font-display text-3xl font-bold text-[#141413]">
              {product.name}
            </h1>

            <div className="mt-3 flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={cn(
                        'h-4 w-4',
                        i < Math.round(product.rating)
                          ? 'fill-current'
                          : 'text-[#d6d6d0]'
                      )}
                    />
                  ))}
                </div>
                <span className="text-sm font-semibold text-[#141413]">
                  {product.rating.toFixed(1)}
                </span>
                <span className="text-sm text-[#6b6b66]">
                  ({product.reviewCount + (localReviews.length - product.reviews.length)} reviews)
                </span>
              </div>
              <span className="text-xs font-medium text-emerald-700 inline-flex items-center gap-1">
                <Check className="h-3.5 w-3.5" />
                {product.inStock ? `In Stock (${product.stockCount} left)` : 'Out of Stock'}
              </span>
            </div>
          </div>

          <div className="flex items-baseline gap-3 tabular-nums">
            <span className="font-display text-3xl font-bold text-[#141413]">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-lg text-[#9b9b95] line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          <p className="text-sm leading-relaxed text-[#3d3d3a]">
            {product.description}
          </p>

          {/* Variants */}
          {product.variants?.map((variant) => (
            <div key={variant.label} className="space-y-2.5 pt-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold uppercase tracking-wider text-[#141413]">
                  {variant.label}
                </span>
                <span className="font-medium text-[#6b6b66]">{selectedVariant}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {variant.options.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setSelectedVariant(option)}
                    className={cn(
                      'rounded-full border px-4 py-2 text-xs font-semibold transition-all cursor-pointer',
                      selectedVariant === option
                        ? 'border-[#141413] bg-[#141413] text-white'
                        : 'border-[#e6e6e2] bg-white text-[#141413] hover:border-[#141413]'
                    )}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          ))}

          {/* Quantity + CTA */}
          <div className="space-y-3 pt-4 border-t border-[#ededeb]">
            <div className="flex items-center gap-3">
              <div className="inline-flex h-12 items-center rounded-full border border-[#e6e6e2] bg-[#fafaf9] px-1">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-[#ededeb] cursor-pointer"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-10 text-center text-sm font-semibold tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setQuantity((q) => Math.min(product.stockCount, q + 1))
                  }
                  aria-label="Increase quantity"
                  className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-[#ededeb] cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#141413] text-sm font-semibold text-white transition-all hover:bg-[#2a2a28] active:scale-[0.98] disabled:opacity-50 cursor-pointer"
              >
                <ShoppingBag className="h-4 w-4" />
                Add to Bag
              </button>

              <button
                type="button"
                onClick={handleToggleWishlist}
                aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                className={cn(
                  'flex h-12 w-12 shrink-0 items-center justify-center rounded-full border transition-colors cursor-pointer',
                  isWishlisted
                    ? 'border-rose-200 bg-rose-50 text-rose-600'
                    : 'border-[#e6e6e2] bg-white text-[#141413] hover:bg-[#f7f7f5]'
                )}
              >
                <Heart className={cn('h-5 w-5', isWishlisted && 'fill-current')} />
              </button>
            </div>

            <button
              type="button"
              onClick={handleBuyNow}
              disabled={!product.inStock}
              className="flex h-12 w-full items-center justify-center rounded-full border border-[#141413] bg-white text-sm font-semibold text-[#141413] transition-colors hover:bg-[#141413] hover:text-white cursor-pointer"
            >
              Buy Now
            </button>
          </div>

          {/* Specifications */}
          <div className="rounded-2xl border border-[#ededeb] bg-[#fafaf9] p-5 space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#141413]">
              Specifications
            </h2>
            <dl className="divide-y divide-[#ededeb] text-sm">
              {Object.entries(product.specs).map(([key, val]) => (
                <div key={key} className="flex justify-between gap-4 py-2">
                  <dt className="text-[#6b6b66]">{key}</dt>
                  <dd className="text-right font-medium text-[#141413]">{val}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Shipping & Return Policy */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 pt-2">
            <div className="flex items-start gap-2.5 rounded-xl border border-[#ededeb] p-3">
              <Truck className="h-4 w-4 shrink-0 text-[#141413] mt-0.5" />
              <div className="text-xs">
                <p className="font-semibold text-[#141413]">Fast Shipping</p>
                <p className="text-[#6b6b66]">Free over $100</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5 rounded-xl border border-[#ededeb] p-3">
              <RefreshCw className="h-4 w-4 shrink-0 text-[#141413] mt-0.5" />
              <div className="text-xs">
                <p className="font-semibold text-[#141413]">30-Day Returns</p>
                <p className="text-[#6b6b66]">Prepaid label</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5 rounded-xl border border-[#ededeb] p-3">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#141413] mt-0.5" />
              <div className="text-xs">
                <p className="font-semibold text-[#141413]">2-Year Warranty</p>
                <p className="text-[#6b6b66]">Authenticity guaranteed</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Customer Reviews Section */}
      <section className="mt-16 border-t border-[#ededeb] pt-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-2xl font-bold text-[#141413]">
              Customer Reviews
            </h2>
            <p className="mt-1 text-sm text-[#6b6b66]">
              Share your experience with {product.name}.
            </p>
            <form
              onSubmit={handleAddReview}
              className="mt-6 space-y-4 rounded-2xl border border-[#ededeb] bg-[#fafaf9] p-6"
            >
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#141413]">
                  Rating
                </label>
                <div className="mt-2 flex gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setReviewRating(star)}
                      aria-label={`Rate ${star} stars`}
                      className="cursor-pointer"
                    >
                      <Star
                        className={cn(
                          'h-5 w-5',
                          star <= reviewRating
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-[#d6d6d0]'
                        )}
                      />
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#141413]">
                  Your Name
                </label>
                <input
                  type="text"
                  value={reviewName}
                  onChange={(e) => setReviewName(e.target.value)}
                  placeholder="Alex M."
                  className="mt-1.5 h-10 w-full rounded-xl border border-[#e6e6e2] bg-white px-3.5 text-sm focus:border-[#141413] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#141413]">
                  Review
                </label>
                <textarea
                  rows={3}
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="What stood out about quality, fit, or performance?"
                  className="mt-1.5 w-full rounded-xl border border-[#e6e6e2] bg-white p-3.5 text-sm focus:border-[#141413] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-full bg-[#141413] py-2.5 text-sm font-semibold text-white hover:bg-[#2a2a28] cursor-pointer"
              >
                Submit Review
              </button>
            </form>
          </div>

          <div className="lg:col-span-7 space-y-4">
            {localReviews.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#e6e6e2] p-10 text-center">
                <p className="text-sm font-medium text-[#141413]">No reviews yet</p>
                <p className="mt-1 text-xs text-[#6b6b66]">
                  Be the first to review {product.name}.
                </p>
              </div>
            ) : (
              localReviews.map((rev) => (
                <div
                  key={rev.id}
                  className="rounded-2xl border border-[#ededeb] bg-white p-6"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-sm text-[#141413]">
                        {rev.author}
                      </span>
                      {rev.verified && (
                        <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                          Verified Buyer
                        </span>
                      )}
                    </div>
                    <span className="text-xs text-[#9b9b95]">{rev.date}</span>
                  </div>
                  <div className="mt-2 flex text-amber-400">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#3d3d3a]">
                    {rev.comment}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-16 border-t border-[#ededeb] pt-14">
          <h2 className="font-display text-2xl font-bold text-[#141413]">
            You May Also Like
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
