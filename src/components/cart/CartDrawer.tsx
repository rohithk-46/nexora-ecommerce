import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus, ShoppingBag, Trash2, X, ArrowRight } from 'lucide-react';
import { useCartStore } from '../../store/useCartStore';
import { formatPrice } from '../../utils/format';

export function CartDrawer() {
  const navigate = useNavigate();
  const {
    items,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
    getSubtotal,
    getDiscountAmount,
    getTotalItems,
  } = useCartStore();

  const subtotal = getSubtotal();
  const discount = getDiscountAmount();
  const totalItems = getTotalItems();
  const freeShippingThreshold = 100;
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);
  const progressPercent = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeDrawer}
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            aria-label="Shopping bag"
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-white shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#ededeb] px-6 py-4">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#141413]" />
                <h2 className="font-display text-lg font-bold text-[#141413]">
                  Your Bag ({totalItems})
                </h2>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close bag"
                className="flex h-9 w-9 items-center justify-center rounded-full text-[#6b6b66] transition-colors hover:bg-[#f7f7f5] hover:text-[#141413] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Free shipping progress */}
            {items.length > 0 && (
              <div className="border-b border-[#ededeb] bg-[#fafaf9] px-6 py-3">
                <p className="text-xs font-medium text-[#141413]">
                  {remainingForFreeShipping === 0
                    ? 'You have unlocked complimentary express shipping.'
                    : `Add ${formatPrice(remainingForFreeShipping)} more for complimentary shipping.`}
                </p>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#e6e6e2]">
                  <div
                    className="h-full rounded-full bg-[#141413] transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>
            )}

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-12">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#f7f7f5] text-[#6b6b66]">
                    <ShoppingBag className="h-7 w-7" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-[#141413]">
                    Your bag is empty
                  </h3>
                  <p className="mt-1.5 max-w-xs text-sm text-[#6b6b66]">
                    Explore our curated collection of electronics, fashion, beauty, and home essentials.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      closeDrawer();
                      navigate('/shop');
                    }}
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#141413] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2a2a28] cursor-pointer"
                  >
                    Start Shopping
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-[#ededeb]">
                  {items.map((item) => (
                    <li key={item.id} className="flex gap-4 py-4">
                      <Link
                        to={`/product/${item.product.slug}`}
                        onClick={closeDrawer}
                        className="h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-[#f7f7f5]"
                      >
                        <img
                          src={item.product.images[0]}
                          alt={item.product.name}
                          className="h-full w-full object-cover"
                        />
                      </Link>
                      <div className="flex flex-1 flex-col justify-between min-w-0">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              to={`/product/${item.product.slug}`}
                              onClick={closeDrawer}
                              className="truncate font-display text-sm font-semibold text-[#141413] hover:underline"
                            >
                              {item.product.name}
                            </Link>
                            <button
                              type="button"
                              onClick={() => removeItem(item.id)}
                              aria-label={`Remove ${item.product.name}`}
                              className="text-[#9b9b95] hover:text-rose-600 transition-colors cursor-pointer"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                          {item.selectedVariant && (
                            <p className="mt-0.5 text-xs text-[#6b6b66]">
                              Option: {item.selectedVariant}
                            </p>
                          )}
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-full border border-[#e6e6e2] bg-[#fafaf9]">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              aria-label="Decrease quantity"
                              className="flex h-7 w-7 items-center justify-center text-[#141413] hover:bg-[#ededeb] rounded-l-full cursor-pointer"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="w-7 text-center text-xs font-semibold tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              aria-label="Increase quantity"
                              className="flex h-7 w-7 items-center justify-center text-[#141413] hover:bg-[#ededeb] rounded-r-full cursor-pointer"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <span className="text-sm font-bold tabular-nums text-[#141413]">
                            {formatPrice(item.product.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-[#ededeb] bg-white px-6 py-5 space-y-4">
                <div className="space-y-1.5 text-sm">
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
                  <div className="flex justify-between text-xs text-[#6b6b66]">
                    <span>Shipping</span>
                    <span>{subtotal >= 100 ? 'Free' : 'Calculated at checkout'}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      closeDrawer();
                      navigate('/cart');
                    }}
                    className="h-11 rounded-full border border-[#e6e6e2] bg-white text-sm font-semibold text-[#141413] transition-colors hover:bg-[#f7f7f5] cursor-pointer"
                  >
                    View Bag
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      closeDrawer();
                      navigate('/checkout');
                    }}
                    className="h-11 rounded-full bg-[#141413] text-sm font-semibold text-white transition-colors hover:bg-[#2a2a28] cursor-pointer"
                  >
                    Checkout
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
