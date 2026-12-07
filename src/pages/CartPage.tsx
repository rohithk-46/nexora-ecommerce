import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  X,
} from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import { useToastStore } from '../store/useToastStore';
import { formatPrice } from '../utils/format';

export function CartPage() {
  const navigate = useNavigate();
  const {
    items,
    appliedCoupon,
    updateQuantity,
    removeItem,
    applyCoupon,
    removeCoupon,
    getSubtotal,
    getDiscountAmount,
    getShippingCost,
  } = useCartStore();
  const showToast = useToastStore((s) => s.showToast);

  const [couponInput, setCouponInput] = useState('');

  const subtotal = getSubtotal();
  const discount = getDiscountAmount();
  const shipping = getShippingCost('standard');
  const total = Math.max(0, subtotal - discount + shipping);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const result = applyCoupon(couponInput);
    showToast({
      type: result.success ? 'success' : 'error',
      title: result.success ? 'Coupon Applied' : 'Coupon Error',
      description: result.message,
    });
    if (result.success) setCouponInput('');
  };

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#f7f7f5] text-[#6b6b66]">
          <ShoppingBag className="h-7 w-7" />
        </div>
        <h1 className="mt-5 font-display text-3xl font-bold text-[#141413]">
          Your shopping bag is empty
        </h1>
        <p className="mt-2 text-sm text-[#6b6b66]">
          Looks like you haven’t added any items yet. Explore our latest arrivals and best sellers.
        </p>
        <Link
          to="/shop"
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#141413] px-7 py-3 text-sm font-semibold text-white hover:bg-[#2a2a28]"
        >
          Continue Shopping
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-b border-[#ededeb] pb-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#6b6b66]">
          Review Order
        </p>
        <h1 className="mt-1.5 font-display text-3xl font-bold text-[#141413]">
          Shopping Bag
        </h1>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Cart Items */}
        <div className="lg:col-span-8">
          <ul className="divide-y divide-[#ededeb] border-b border-[#ededeb]">
            {items.map((item) => (
              <li key={item.id} className="flex gap-5 py-6">
                <Link
                  to={`/product/${item.product.slug}`}
                  className="h-28 w-24 shrink-0 overflow-hidden rounded-2xl bg-[#f7f7f5] sm:h-32 sm:w-28"
                >
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="h-full w-full object-cover"
                  />
                </Link>

                <div className="flex flex-1 flex-col justify-between">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-[#6b6b66]">
                        {item.product.brand}
                      </p>
                      <Link
                        to={`/product/${item.product.slug}`}
                        className="mt-0.5 block font-display text-base font-semibold text-[#141413] hover:underline"
                      >
                        {item.product.name}
                      </Link>
                      {item.selectedVariant && (
                        <p className="mt-1 text-xs text-[#6b6b66]">
                          Option: {item.selectedVariant}
                        </p>
                      )}
                    </div>
                    <p className="text-base font-bold tabular-nums text-[#141413]">
                      {formatPrice(item.product.price * item.quantity)}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <div className="inline-flex items-center rounded-full border border-[#e6e6e2] bg-[#fafaf9]">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        aria-label="Decrease quantity"
                        className="flex h-8 w-8 items-center justify-center rounded-l-full hover:bg-[#ededeb] cursor-pointer"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-8 text-center text-xs font-semibold tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        aria-label="Increase quantity"
                        className="flex h-8 w-8 items-center justify-center rounded-r-full hover:bg-[#ededeb] cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6b6b66] hover:text-rose-600 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Remove
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-6">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#141413] hover:underline underline-offset-4"
            >
              Continue Shopping
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Summary */}
        <div className="lg:col-span-4">
          <div className="sticky top-24 rounded-3xl border border-[#e6e6e2] bg-[#fafaf9] p-6 space-y-6">
            <h2 className="font-display text-lg font-bold text-[#141413]">
              Order Summary
            </h2>

            {/* Coupon Form */}
            <form onSubmit={handleApplyCoupon} className="space-y-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#6b6b66]">
                Promo Code
              </label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#9b9b95]" />
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="NEXORA10"
                    className="h-10 w-full rounded-full border border-[#e6e6e2] bg-white pl-9 pr-3 text-xs font-medium uppercase focus:border-[#141413] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="h-10 rounded-full bg-[#141413] px-4 text-xs font-semibold text-white hover:bg-[#2a2a28] cursor-pointer"
                >
                  Apply
                </button>
              </div>
              {appliedCoupon && (
                <div className="flex items-center justify-between rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2 text-xs text-emerald-800">
                  <span>
                    <strong>{appliedCoupon.code}</strong> · {appliedCoupon.description}
                  </span>
                  <button
                    type="button"
                    onClick={removeCoupon}
                    aria-label="Remove coupon"
                    className="cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </form>

            <div className="space-y-2.5 border-t border-[#e6e6e2] pt-4 text-sm">
              <div className="flex justify-between text-[#6b6b66]">
                <span>Subtotal</span>
                <span className="font-medium tabular-nums text-[#141413]">
                  {formatPrice(subtotal)}
                </span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Discount</span>
                  <span className="font-medium tabular-nums">-{formatPrice(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#6b6b66]">
                <span>Estimated Shipping</span>
                <span className="font-medium tabular-nums text-[#141413]">
                  {shipping === 0 ? 'Free' : formatPrice(shipping)}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#e6e6e2] pt-3 text-base font-bold text-[#141413]">
                <span>Total</span>
                <span className="tabular-nums">{formatPrice(total)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => navigate('/checkout')}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#141413] text-sm font-semibold text-white transition-colors hover:bg-[#2a2a28] cursor-pointer"
            >
              Proceed to Checkout
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
