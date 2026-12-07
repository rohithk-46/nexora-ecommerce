import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Headphones,
  RefreshCw,
  ShieldCheck,
  Star,
  Truck,
} from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/products/ProductCard';
import { useToastStore } from '../store/useToastStore';

const TESTIMONIALS = [
  {
    id: 't1',
    name: 'Hannah Lindqvist',
    role: 'Architect, Stockholm',
    rating: 5,
    quote:
      'Every piece I have ordered from NEXORA feels thoughtfully vetted. The packaging, delivery speed, and product quality rival flagship boutiques.',
  },
  {
    id: 't2',
    name: 'Julian Mercer',
    role: 'Creative Director, New York',
    rating: 5,
    quote:
      'Finally an online store that pairs Apple-grade hardware with refined apparel and home objects without visual clutter.',
  },
  {
    id: 't3',
    name: 'Priya Nair',
    role: 'Product Designer, San Francisco',
    rating: 5,
    quote:
      'The Aether headphones and Kyoto pour-over set arrived in 48 hours. Seamless checkout and genuinely helpful customer care.',
  },
];

const VALUE_PROPS = [
  {
    icon: ShieldCheck,
    title: 'Secure Payments',
    description: '256-bit encrypted checkout with major cards and digital wallets.',
  },
  {
    icon: Truck,
    title: 'Fast Express Delivery',
    description: 'Complimentary shipping on orders over $100 with live tracking.',
  },
  {
    icon: RefreshCw,
    title: '30-Day Easy Returns',
    description: 'Effortless, prepaid returns and instant exchanges within 30 days.',
  },
  {
    icon: Headphones,
    title: 'Dedicated Support',
    description: 'Real product specialists available 7 days a week.',
  },
];

export function HomePage() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(() => {
    try {
      return Boolean(localStorage.getItem('nexora_newsletter_email'));
    } catch {
      return false;
    }
  });
  const showToast = useToastStore((s) => s.showToast);

  const trendingProducts = PRODUCTS.filter((p) => p.isTrending).slice(0, 4);
  const newArrivals = PRODUCTS.filter((p) => p.isNewArrival);
  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller).slice(0, 4);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    if (!isValid) {
      showToast({
        type: 'error',
        title: 'Invalid email address',
        description: 'Please enter a valid email to subscribe.',
      });
      return;
    }
    localStorage.setItem('nexora_newsletter_email', trimmed);
    setSubscribed(true);
    setEmail('');
    showToast({
      type: 'success',
      title: 'Welcome to NEXORA',
      description: 'Use code NEXORA10 for 10% off your first order.',
    });
  };

  return (
    <div className="bg-white">
      {/* C. Hero Section */}
      <section className="relative overflow-hidden bg-[#f7f7f5]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 space-y-6"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#e6e6e2] bg-white px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#6b6b66]">
              Winter / Studio Collection
            </span>
            <h1 className="font-display text-4xl font-bold tracking-tight text-[#141413] sm:text-5xl lg:text-6xl leading-[1.06]">
              Everything You Love. One Place.
            </h1>
            <p className="max-w-lg text-base leading-relaxed text-[#6b6b66] sm:text-lg">
              Discover precision-crafted electronics, tailored essentials, botanical skincare, and architectural home pieces—curated for modern living.
            </p>
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                to="/shop"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-[#141413] px-7 text-sm font-semibold text-white transition-all hover:bg-[#2a2a28] active:scale-[0.98]"
              >
                Shop Now
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#categories"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-[#141413]/20 bg-white px-7 text-sm font-semibold text-[#141413] transition-colors hover:border-[#141413]"
              >
                Explore Collections
              </a>
            </div>
            <div className="flex items-center gap-6 pt-4 text-xs font-medium text-[#6b6b66]">
              <span>4.9/5 Average Rating</span>
              <span className="h-3 w-px bg-[#d6d6d0]" />
              <span>Free Shipping $100+</span>
              <span className="h-3 w-px bg-[#d6d6d0]" />
              <span>30-Day Returns</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-7 overflow-hidden rounded-3xl bg-[#ededeb] shadow-sm">
                <img
                  src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=85"
                  alt="Editorial lifestyle shopping collection"
                  className="aspect-[4/5] h-full w-full object-cover"
                />
              </div>
              <div className="col-span-5 flex flex-col gap-4">
                <div className="overflow-hidden rounded-3xl bg-[#ededeb] shadow-sm flex-1">
                  <img
                    src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=80"
                    alt="Aether Studio ANC Headphones"
                    className="h-full w-full object-cover"
                  />
                </div>
                <Link
                  to="/product/aether-anc-headphones"
                  className="rounded-2xl border border-[#e6e6e2] bg-white p-4 transition-shadow hover:shadow-md"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#b85d3b]">
                    Featured Drop
                  </p>
                  <p className="mt-1 font-display text-sm font-bold text-[#141413]">
                    Aether Studio ANC
                  </p>
                  <p className="mt-0.5 text-xs text-[#6b6b66]">$329 · Save $70</p>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* D. Category Section */}
      <section id="categories" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#6b6b66]">
              Departments
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-bold text-[#141413] sm:text-3xl">
              Shop by Category
            </h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#141413] hover:underline underline-offset-4"
          >
            View all products <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {CATEGORIES.map((category) => (
            <Link
              key={category.id}
              to={`/shop?category=${category.slug}`}
              className="group relative overflow-hidden rounded-2xl bg-[#f7f7f5] aspect-[3/4] flex items-end p-4"
            >
              <img
                src={category.image}
                alt={category.name}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
              <div className="relative z-10 text-white">
                <h3 className="font-display text-base font-semibold">{category.name}</h3>
                <p className="mt-0.5 text-[11px] text-white/80">
                  {category.productCount} items
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* E. Trending Products */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#b85d3b]">
              Most Wanted
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-bold text-[#141413] sm:text-3xl">
              Trending Now
            </h2>
          </div>
          <Link
            to="/shop?sort=popular"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#141413] hover:underline underline-offset-4"
          >
            Explore trending <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {trendingProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* F. Promotional Banner */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-[#141413] text-white">
          <div className="grid grid-cols-1 items-center lg:grid-cols-12">
            <div className="p-8 sm:p-12 lg:col-span-7 lg:p-16 space-y-5">
              <span className="inline-block rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-[#e5b299]">
                Seasonal Archive Sale
              </span>
              <h2 className="font-display text-3xl font-bold sm:text-4xl leading-tight">
                Up to 25% Off Curated Essentials.
              </h2>
              <p className="max-w-md text-sm sm:text-base text-white/75 leading-relaxed">
                Elevate your workspace, wardrobe, and daily rituals. Enjoy limited-time pricing plus an extra 10% off with code <span className="font-semibold text-white">NEXORA10</span>.
              </p>
              <div className="pt-2">
                <Link
                  to="/shop?deals=true"
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-7 text-sm font-semibold text-[#141413] transition-colors hover:bg-[#f2f2ef]"
                >
                  Shop Seasonal Deals
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
            <div className="h-64 sm:h-80 lg:h-full lg:col-span-5">
              <img
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=900&q=80"
                alt="NEXORA Seasonal Deals"
                loading="lazy"
                className="h-full w-full object-cover opacity-90"
              />
            </div>
          </div>
        </div>
      </section>

      {/* G. New Arrivals (Horizontal Layout) */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#6b6b66]">
              Just Landed
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-bold text-[#141413] sm:text-3xl">
              New Arrivals
            </h2>
          </div>
          <Link
            to="/shop?new=true"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#141413] hover:underline underline-offset-4"
          >
            View all new <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 flex gap-5 overflow-x-auto pb-4 no-scrollbar snap-x snap-mandatory">
          {newArrivals.map((product) => (
            <div
              key={product.id}
              className="w-[260px] sm:w-[290px] shrink-0 snap-start"
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </section>

      {/* H. Best Sellers */}
      <section className="bg-[#fafaf9] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#6b6b66]">
                Customer Favorites
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-bold text-[#141413] sm:text-3xl">
                Best Sellers
              </h2>
            </div>
            <Link
              to="/shop?sort=rating"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#141413] hover:underline underline-offset-4"
            >
              See top rated <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* I. Why Choose NEXORA? */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#6b6b66]">
            The NEXORA Standard
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold text-[#141413] sm:text-3xl">
            Why Choose NEXORA?
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VALUE_PROPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-[#ededeb] bg-white p-6 transition-shadow hover:shadow-sm"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f7f7f5] text-[#141413]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-base font-semibold text-[#141413]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#6b6b66]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* J. Customer Reviews */}
      <section className="border-y border-[#ededeb] bg-[#fafaf9] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#6b6b66]">
                Verified Voices
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-bold text-[#141413] sm:text-3xl">
                Loved by Modern Shoppers
              </h2>
            </div>
            <div className="flex items-center gap-2 text-sm font-medium text-[#141413]">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <span>4.9 average from 2,400+ reviews</span>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.id}
                className="flex flex-col justify-between rounded-2xl border border-[#e6e6e2] bg-white p-6"
              >
                <div>
                  <div className="flex text-amber-400">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#141413]">
                    “{t.quote}”
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#ededeb]">
                  <p className="text-sm font-semibold text-[#141413]">{t.name}</p>
                  <p className="text-xs text-[#6b6b66]">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* K. Newsletter Subscription */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#e6e6e2] bg-[#f7f7f5] px-6 py-12 text-center sm:px-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#6b6b66]">
            Private Access
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold text-[#141413] sm:text-3xl">
            Join the NEXORA Edit
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#6b6b66]">
            Receive early access to limited drops, seasonal archive sales, and 10% off your first order.
          </p>

          {subscribed ? (
            <div className="mx-auto mt-6 inline-flex items-center gap-2 rounded-full bg-emerald-50 border border-emerald-200 px-5 py-3 text-sm font-medium text-emerald-800">
              <Check className="h-4 w-4" />
              You’re on the list! Use code <span className="font-bold">NEXORA10</span> at checkout.
            </div>
          ) : (
            <form
              onSubmit={handleNewsletterSubmit}
              className="mx-auto mt-6 flex max-w-md flex-col gap-3 sm:flex-row"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                aria-label="Email address"
                className="h-12 flex-1 rounded-full border border-[#e6e6e2] bg-white px-5 text-sm text-[#141413] placeholder:text-[#9b9b95] focus:border-[#141413] focus:outline-none"
              />
              <button
                type="submit"
                className="h-12 rounded-full bg-[#141413] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#2a2a28] cursor-pointer"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
