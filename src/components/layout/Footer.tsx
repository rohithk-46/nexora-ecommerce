import { Link } from 'react-router-dom';
import { Logo } from '../common/Logo';
import { Instagram, Twitter, Youtube, CreditCard, ShieldCheck } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-[#e6e6e2] bg-[#fafaf9] text-[#141413]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Logo />
            <p className="text-sm font-medium text-[#141413]">
              Discover More. Shop Smarter.
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-[#6b6b66]">
              NEXORA curates elevated essentials across technology, tailored fashion, clean beauty, and architectural home objects—built to last.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="#instagram"
                onClick={(e) => e.preventDefault()}
                aria-label="NEXORA on Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e6e6e2] bg-white text-[#141413] transition-colors hover:border-[#141413]"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="#twitter"
                onClick={(e) => e.preventDefault()}
                aria-label="NEXORA on Twitter"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e6e6e2] bg-white text-[#141413] transition-colors hover:border-[#141413]"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a
                href="#youtube"
                onClick={(e) => e.preventDefault()}
                aria-label="NEXORA on YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e6e6e2] bg-white text-[#141413] transition-colors hover:border-[#141413]"
              >
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#141413]">
              Shop
            </h3>
            <ul className="space-y-2.5 text-sm text-[#6b6b66]">
              <li>
                <Link to="/shop" className="hover:text-[#141413] transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link to="/shop?new=true" className="hover:text-[#141413] transition-colors">
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link to="/shop?deals=true" className="hover:text-[#141413] transition-colors">
                  Seasonal Deals
                </Link>
              </li>
              <li>
                <Link to="/shop?category=electronics" className="hover:text-[#141413] transition-colors">
                  Electronics
                </Link>
              </li>
              <li>
                <Link to="/shop?category=fashion" className="hover:text-[#141413] transition-colors">
                  Fashion
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#141413]">
              Customer Care
            </h3>
            <ul className="space-y-2.5 text-sm text-[#6b6b66]">
              <li>
                <Link to="/account" className="hover:text-[#141413] transition-colors">
                  Order Tracking & History
                </Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-[#141413] transition-colors">
                  Shopping Bag
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="hover:text-[#141413] transition-colors">
                  Saved Wishlist
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#141413] transition-colors">
                  Shipping & 30-Day Returns
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-[#141413] transition-colors">
                  Member Sign In
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#141413]">
              Company & Trust
            </h3>
            <ul className="space-y-2.5 text-sm text-[#6b6b66]">
              <li>
                <Link to="/about" className="hover:text-[#141413] transition-colors">
                  Our Design Philosophy
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#141413] transition-colors">
                  Sustainability Standards
                </Link>
              </li>
              <li className="flex items-center gap-2 pt-2 text-xs font-medium text-[#141413]">
                <ShieldCheck className="h-4 w-4 text-emerald-700" />
                <span>256-bit SSL Encrypted Checkout</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#e6e6e2] pt-8 sm:flex-row">
          <p className="text-xs text-[#6b6b66]">
            © {new Date().getFullYear()} NEXORA Commerce Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-xs font-medium text-[#6b6b66]">
            <CreditCard className="h-4 w-4 text-[#141413]" />
            <span className="rounded border border-[#e6e6e2] bg-white px-2 py-0.5">VISA</span>
            <span className="rounded border border-[#e6e6e2] bg-white px-2 py-0.5">Mastercard</span>
            <span className="rounded border border-[#e6e6e2] bg-white px-2 py-0.5">Amex</span>
            <span className="rounded border border-[#e6e6e2] bg-white px-2 py-0.5">Apple Pay</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
