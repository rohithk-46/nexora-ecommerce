import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  CreditCard,
  Lock,
  ShoppingBag,
  Tag,
  Truck,
  X,
} from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import { useAuthStore } from '../store/useAuthStore';
import { useToastStore } from '../store/useToastStore';
import { Order, ShippingAddress } from '../types';
import { formatPrice, cn } from '../utils/format';

export function CheckoutPage() {
  const {
    items,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    clearCart,
    getSubtotal,
    getDiscountAmount,
    getShippingCost,
  } = useCartStore();
  const user = useAuthStore((s) => s.user);
  const addOrder = useAuthStore((s) => s.addOrder);
  const showToast = useToastStore((s) => s.showToast);

  const [shippingMethod, setShippingMethod] = useState<
    'standard' | 'express' | 'overnight'
  >('standard');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'apple-pay' | 'cod'>(
    'card'
  );
  const [couponCode, setCouponCode] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  const [address, setAddress] = useState<ShippingAddress>({
    fullName: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    postalCode: '',
    country: 'United States',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof ShippingAddress, string>>>(
    {}
  );

  const updateAddressField = (field: keyof ShippingAddress, value: string) => {
    setAddress((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const subtotal = getSubtotal();
  const discount = getDiscountAmount();
  const shipping = getShippingCost(shippingMethod);
  const total = Math.max(0, subtotal - discount + shipping);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof ShippingAddress, string>> = {};
    if (!address.fullName.trim()) nextErrors.fullName = 'Full name is required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address.email.trim())) {
      nextErrors.email = 'Valid email is required';
    }
    if (!address.phone.trim() || address.phone.trim().length < 7) {
      nextErrors.phone = 'Valid phone number is required';
    }
    if (!address.addressLine1.trim()) {
      nextErrors.addressLine1 = 'Street address is required';
    }
    if (!address.city.trim()) nextErrors.city = 'City is required';
    if (!address.state.trim()) nextErrors.state = 'State / Province is required';
    if (!address.postalCode.trim()) nextErrors.postalCode = 'Postal code is required';

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCode.trim()) return;
    const res = applyCoupon(couponCode);
    showToast({
      type: res.success ? 'success' : 'error',
      title: res.success ? 'Coupon Applied' : 'Invalid Coupon',
      description: res.message,
    });
    if (res.success) setCouponCode('');
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      showToast({
        type: 'error',
        title: 'Please check your shipping details',
        description: 'Some required fields need attention.',
      });
      return;
    }

    const order: Order = {
      id: `NX-${Math.floor(10000 + Math.random() * 90000)}`,
      date: new Date().toISOString().split('T')[0],
      status: 'Processing',
      items: items.map((i) => ({
        productId: i.product.id,
        name: i.product.name,
        brand: i.product.brand,
        image: i.product.images[0],
        price: i.product.price,
        quantity: i.quantity,
        selectedVariant: i.selectedVariant,
      })),
      subtotal,
      discount,
      shipping,
      total,
      shippingAddress: address,
      shippingMethod,
      paymentMethod,
      couponCode: appliedCoupon?.code,
    };

    addOrder(order);
    clearCart();
    setConfirmedOrder(order);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (confirmedOrder) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
        <div className="rounded-3xl border border-[#e6e6e2] bg-white p-8 sm:p-10 text-center shadow-sm">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-emerald-700">
            Order Confirmed
          </p>
          <h1 className="mt-1.5 font-display text-3xl font-bold text-[#141413]">
            Thank you, {confirmedOrder.shippingAddress.fullName.split(' ')[0]}!
          </h1>
          <p className="mt-2 text-sm text-[#6b6b66]">
            Your order <span className="font-semibold text-[#141413]">{confirmedOrder.id}</span> has been recorded. A confirmation summary has been prepared for{' '}
            <span className="font-medium text-[#141413]">
              {confirmedOrder.shippingAddress.email}
            </span>
            .
          </p>
          <p className="mt-2 rounded-xl bg-[#f7f7f5] px-4 py-2 text-xs text-[#6b6b66]">
            Demo Notice: No real payment was processed. Connect a payment gateway (e.g. Stripe) for live transactions.
          </p>

          <div className="mt-8 rounded-2xl border border-[#ededeb] bg-[#fafaf9] p-5 text-left space-y-3">
            <div className="flex justify-between text-xs font-semibold uppercase tracking-wider text-[#6b6b66]">
              <span>Order Summary</span>
              <span>{confirmedOrder.date}</span>
            </div>
            <ul className="divide-y divide-[#ededeb]">
              {confirmedOrder.items.map((item, idx) => (
                <li key={idx} className="flex items-center justify-between py-2.5 text-sm">
                  <span className="text-[#141413]">
                    {item.quantity} × {item.name}
                  </span>
                  <span className="font-semibold tabular-nums">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>
            <div className="flex justify-between border-t border-[#e6e6e2] pt-3 text-base font-bold text-[#141413]">
              <span>Total</span>
              <span className="tabular-nums">{formatPrice(confirmedOrder.total)}</span>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/shop"
              className="rounded-full bg-[#141413] px-7 py-3 text-sm font-semibold text-white hover:bg-[#2a2a28]"
            >
              Continue Shopping
            </Link>
            <Link
              to={user ? '/account' : '/login'}
              className="rounded-full border border-[#e6e6e2] px-7 py-3 text-sm font-semibold text-[#141413] hover:bg-[#f7f7f5]"
            >
              View Order History
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <ShoppingBag className="mx-auto h-10 w-10 text-[#6b6b66]" />
        <h1 className="mt-4 font-display text-2xl font-bold text-[#141413]">
          Your bag is empty
        </h1>
        <p className="mt-2 text-sm text-[#6b6b66]">
          Add items to your bag before proceeding to checkout.
        </p>
        <Link
          to="/shop"
          className="mt-6 inline-flex rounded-full bg-[#141413] px-7 py-3 text-sm font-semibold text-white"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  const inputClass = (field: keyof ShippingAddress) =>
    cn(
      'mt-1.5 h-11 w-full rounded-xl border bg-white px-3.5 text-sm text-[#141413] focus:outline-none',
      errors[field]
        ? 'border-rose-500 focus:border-rose-600'
        : 'border-[#e6e6e2] focus:border-[#141413]'
    );

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-b border-[#ededeb] pb-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#6b6b66]">
          Secure Checkout
        </p>
        <h1 className="mt-1.5 font-display text-3xl font-bold text-[#141413]">
          Complete Your Order
        </h1>
      </div>

      <form
        onSubmit={handlePlaceOrder}
        className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12"
      >
        {/* Left: Forms */}
        <div className="lg:col-span-7 space-y-8">
          {/* Contact & Delivery */}
          <section className="rounded-3xl border border-[#ededeb] bg-white p-6 sm:p-8 space-y-5">
            <h2 className="font-display text-lg font-bold text-[#141413]">
              1. Contact & Delivery Address
            </h2>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="text-xs font-semibold text-[#141413]">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={address.fullName}
                  onChange={(e) => updateAddressField('fullName', e.target.value)}
                  placeholder="Alex Morgan"
                  className={inputClass('fullName')}
                />
                {errors.fullName && (
                  <p className="mt-1 text-xs text-rose-600">{errors.fullName}</p>
                )}
              </div>

              <div>
                <label className="text-xs font-semibold text-[#141413]">
                  Email Address *
                </label>
                <input
                  type="email"
                  value={address.email}
                  onChange={(e) => updateAddressField('email', e.target.value)}
                  placeholder="alex@example.com"
                  className={inputClass('email')}
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-rose-600">{errors.email}</p>
                )}
              </div>

              <div>
                <label className="text-xs font-semibold text-[#141413]">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  value={address.phone}
                  onChange={(e) => updateAddressField('phone', e.target.value)}
                  placeholder="+1 (415) 555-0192"
                  className={inputClass('phone')}
                />
                {errors.phone && (
                  <p className="mt-1 text-xs text-rose-600">{errors.phone}</p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label className="text-xs font-semibold text-[#141413]">
                  Street Address *
                </label>
                <input
                  type="text"
                  value={address.addressLine1}
                  onChange={(e) => updateAddressField('addressLine1', e.target.value)}
                  placeholder="742 Evergreen Terrace"
                  className={inputClass('addressLine1')}
                />
                {errors.addressLine1 && (
                  <p className="mt-1 text-xs text-rose-600">
                    {errors.addressLine1}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label className="text-xs font-semibold text-[#141413]">
                  Apartment, Suite, etc. (Optional)
                </label>
                <input
                  type="text"
                  value={address.addressLine2}
                  onChange={(e) =>
                    setAddress({ ...address, addressLine2: e.target.value })
                  }
                  placeholder="Apt 4B"
                  className={inputClass('addressLine2')}
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-[#141413]">
                  City *
                </label>
                <input
                  type="text"
                  value={address.city}
                  onChange={(e) => updateAddressField('city', e.target.value)}
                  placeholder="San Francisco"
                  className={inputClass('city')}
                />
                {errors.city && (
                  <p className="mt-1 text-xs text-rose-600">{errors.city}</p>
                )}
              </div>

              <div>
                <label className="text-xs font-semibold text-[#141413]">
                  State / Province *
                </label>
                <input
                  type="text"
                  value={address.state}
                  onChange={(e) => updateAddressField('state', e.target.value)}
                  placeholder="CA"
                  className={inputClass('state')}
                />
                {errors.state && (
                  <p className="mt-1 text-xs text-rose-600">{errors.state}</p>
                )}
              </div>

              <div>
                <label className="text-xs font-semibold text-[#141413]">
                  Postal Code *
                </label>
                <input
                  type="text"
                  value={address.postalCode}
                  onChange={(e) => updateAddressField('postalCode', e.target.value)}
                  placeholder="94107"
                  className={inputClass('postalCode')}
                />
                {errors.postalCode && (
                  <p className="mt-1 text-xs text-rose-600">
                    {errors.postalCode}
                  </p>
                )}
              </div>

              <div>
                <label className="text-xs font-semibold text-[#141413]">
                  Country
                </label>
                <input
                  type="text"
                  value={address.country}
                  onChange={(e) =>
                    setAddress({ ...address, country: e.target.value })
                  }
                  className={inputClass('country')}
                />
              </div>
            </div>
          </section>

          {/* Shipping Method */}
          <section className="rounded-3xl border border-[#ededeb] bg-white p-6 sm:p-8 space-y-4">
            <h2 className="font-display text-lg font-bold text-[#141413]">
              2. Shipping Method
            </h2>
            <div className="space-y-3">
              {[
                {
                  id: 'standard' as const,
                  title: 'Standard Delivery (3–5 Business Days)',
                  price: subtotal >= 100 ? 'Free' : '$12',
                },
                {
                  id: 'express' as const,
                  title: 'Express Courier (2 Business Days)',
                  price: '$15',
                },
                {
                  id: 'overnight' as const,
                  title: 'Overnight Priority (Next Business Day)',
                  price: '$29',
                },
              ].map((opt) => (
                <label
                  key={opt.id}
                  className={cn(
                    'flex items-center justify-between rounded-2xl border p-4 cursor-pointer transition-colors',
                    shippingMethod === opt.id
                      ? 'border-[#141413] bg-[#fafaf9]'
                      : 'border-[#e6e6e2] hover:border-[#141413]/40'
                  )}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="shippingMethod"
                      checked={shippingMethod === opt.id}
                      onChange={() => setShippingMethod(opt.id)}
                      className="accent-[#141413]"
                    />
                    <Truck className="h-4 w-4 text-[#6b6b66]" />
                    <span className="text-sm font-medium text-[#141413]">
                      {opt.title}
                    </span>
                  </div>
                  <span className="text-sm font-bold text-[#141413]">{opt.price}</span>
                </label>
              ))}
            </div>
          </section>

          {/* Payment Method */}
          <section className="rounded-3xl border border-[#ededeb] bg-white p-6 sm:p-8 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-[#141413]">
                3. Payment Selection
              </h2>
              <span className="inline-flex items-center gap-1 text-xs text-[#6b6b66]">
                <Lock className="h-3.5 w-3.5" />
                Demo Checkout
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                { id: 'card' as const, label: 'Credit / Debit Card' },
                { id: 'apple-pay' as const, label: 'Apple Pay' },
                { id: 'cod' as const, label: 'Pay on Delivery' },
              ].map((pm) => (
                <button
                  key={pm.id}
                  type="button"
                  onClick={() => setPaymentMethod(pm.id)}
                  className={cn(
                    'flex items-center justify-center gap-2 rounded-2xl border py-3.5 px-4 text-xs font-semibold transition-all cursor-pointer',
                    paymentMethod === pm.id
                      ? 'border-[#141413] bg-[#141413] text-white'
                      : 'border-[#e6e6e2] bg-white text-[#141413] hover:border-[#141413]'
                  )}
                >
                  <CreditCard className="h-4 w-4" />
                  {pm.label}
                </button>
              ))}
            </div>
            <p className="text-xs text-[#6b6b66]">
              Note: This frontend simulates order placement without charging a real payment method.
            </p>
          </section>
        </div>

        {/* Right: Order Summary */}
        <div className="lg:col-span-5">
          <div className="sticky top-24 rounded-3xl border border-[#e6e6e2] bg-[#fafaf9] p-6 sm:p-8 space-y-6">
            <h2 className="font-display text-lg font-bold text-[#141413]">
              Order Summary ({items.reduce((s, i) => s + i.quantity, 0)})
            </h2>

            <ul className="divide-y divide-[#e6e6e2] max-h-72 overflow-y-auto pr-1">
              {items.map((item) => (
                <li key={item.id} className="flex items-center gap-3.5 py-3">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="h-14 w-14 rounded-xl object-cover bg-white"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="truncate text-sm font-semibold text-[#141413]">
                      {item.product.name}
                    </p>
                    <p className="text-xs text-[#6b6b66]">
                      Qty: {item.quantity}
                      {item.selectedVariant ? ` · ${item.selectedVariant}` : ''}
                    </p>
                  </div>
                  <span className="text-sm font-bold tabular-nums text-[#141413]">
                    {formatPrice(item.product.price * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            {/* Coupon */}
            <div className="space-y-2 border-t border-[#e6e6e2] pt-4">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#9b9b95]" />
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    placeholder="Coupon (e.g. NEXORA10)"
                    className="h-10 w-full rounded-full border border-[#e6e6e2] bg-white pl-9 pr-3 text-xs uppercase focus:border-[#141413] focus:outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleApplyCoupon}
                  className="h-10 rounded-full border border-[#141413] px-4 text-xs font-semibold text-[#141413] hover:bg-[#141413] hover:text-white transition-colors cursor-pointer"
                >
                  Apply
                </button>
              </div>
              {appliedCoupon && (
                <div className="flex items-center justify-between rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2 text-xs text-emerald-800">
                  <span>
                    <strong>{appliedCoupon.code}</strong> applied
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
            </div>

            <div className="space-y-2 border-t border-[#e6e6e2] pt-4 text-sm">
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
                <span>Shipping</span>
                <span className="font-medium tabular-nums text-[#141413]">
                  {shipping === 0 ? 'Free' : formatPrice(shipping)}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#e6e6e2] pt-3 text-lg font-bold text-[#141413]">
                <span>Total</span>
                <span className="tabular-nums">{formatPrice(total)}</span>
              </div>
            </div>

            <button
              type="submit"
              className="flex h-13 w-full items-center justify-center rounded-full bg-[#141413] text-sm font-semibold text-white transition-all hover:bg-[#2a2a28] active:scale-[0.99] cursor-pointer"
            >
              Place Order · {formatPrice(total)}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
