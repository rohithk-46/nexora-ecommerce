import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronDown,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
} from 'lucide-react';
import { Logo } from '../common/Logo';
import { CATEGORIES } from '../../data/categories';
import { useCartStore } from '../../store/useCartStore';
import { useWishlistStore } from '../../store/useWishlistStore';
import { useAuthStore } from '../../store/useAuthStore';
import { SearchOverlay } from '../navigation/SearchOverlay';
import { cn } from '../../utils/format';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [catMenuOpen, setCatMenuOpen] = useState(false);

  const location = useLocation();
  const totalCartItems = useCartStore((s) =>
    s.items.reduce((sum, item) => sum + item.quantity, 0)
  );
  const openDrawer = useCartStore((s) => s.openDrawer);
  const wishlistCount = useWishlistStore((s) => s.items.length);
  const user = useAuthStore((s) => s.user);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setCatMenuOpen(false);
  }, [location.pathname, location.search]);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      'text-sm font-medium transition-colors duration-200',
      isActive ? 'text-[#141413] font-semibold' : 'text-[#6b6b66] hover:text-[#141413]'
    );

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-40 w-full transition-all duration-300',
          scrolled
            ? 'border-b border-[#e6e6e2] bg-white/85 backdrop-blur-lg shadow-[0_4px_24px_rgba(20,20,19,0.04)]'
            : 'border-b border-[#ededeb] bg-white'
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-3 sm:px-6 lg:px-8">
          {/* Left: Mobile Menu + Logo */}
          <div className="flex items-center gap-1.5 sm:gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full text-[#141413] hover:bg-[#f7f7f5] lg:hidden cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
            <Logo />
          </div>

          {/* Center: Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
            <NavLink to="/" className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/shop" className={navLinkClass}>
              Shop
            </NavLink>

            {/* Categories Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setCatMenuOpen(true)}
              onMouseLeave={() => setCatMenuOpen(false)}
            >
              <button
                type="button"
                onClick={() => setCatMenuOpen((prev) => !prev)}
                className="inline-flex items-center gap-1 text-sm font-medium text-[#6b6b66] transition-colors hover:text-[#141413] cursor-pointer py-2"
              >
                Categories
                <ChevronDown
                  className={cn(
                    'h-3.5 w-3.5 transition-transform duration-200',
                    catMenuOpen && 'rotate-180'
                  )}
                />
              </button>

              <AnimatePresence>
                {catMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.16 }}
                    className="absolute left-1/2 top-full z-50 w-72 -translate-x-1/2 rounded-2xl border border-[#e6e6e2] bg-white p-2 shadow-xl"
                  >
                    {CATEGORIES.map((cat) => (
                      <Link
                        key={cat.id}
                        to={`/shop?category=${cat.slug}`}
                        className="flex items-center gap-3 rounded-xl p-2.5 transition-colors hover:bg-[#f7f7f5]"
                      >
                        <img
                          src={cat.image}
                          alt={cat.name}
                          className="h-10 w-10 rounded-lg object-cover"
                        />
                        <div>
                          <p className="text-sm font-semibold text-[#141413]">{cat.name}</p>
                          <p className="text-[11px] text-[#6b6b66] line-clamp-1">
                            {cat.productCount} curated items
                          </p>
                        </div>
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <NavLink to="/shop?new=true" className={navLinkClass}>
              New Arrivals
            </NavLink>
            <NavLink to="/shop?deals=true" className={navLinkClass}>
              Deals
            </NavLink>
            <NavLink to="/about" className={navLinkClass}>
              About
            </NavLink>
          </nav>

          {/* Right: Actions */}
          <div className="flex items-center gap-0.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search products"
              className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full text-[#141413] transition-colors hover:bg-[#f7f7f5] cursor-pointer"
            >
              <Search className="h-[18px] w-[18px]" />
            </button>

            <Link
              to="/wishlist"
              aria-label="Wishlist"
              className="relative flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full text-[#141413] transition-colors hover:bg-[#f7f7f5]"
            >
              <Heart className="h-[18px] w-[18px]" />
              {wishlistCount > 0 && (
                <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#b85d3b] px-1 text-[10px] font-bold text-white">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={openDrawer}
              aria-label="Shopping bag"
              className="relative flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full text-[#141413] transition-colors hover:bg-[#f7f7f5] cursor-pointer"
            >
              <ShoppingBag className="h-[18px] w-[18px]" />
              {totalCartItems > 0 && (
                <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#141413] px-1 text-[10px] font-bold text-white">
                  {totalCartItems}
                </span>
              )}
            </button>

            <Link
              to={user ? '/account' : '/login'}
              aria-label={user ? 'Account profile' : 'Sign in'}
              className="flex h-9 w-9 sm:h-10 sm:w-auto items-center justify-center gap-2 rounded-full sm:px-2.5 text-sm font-medium text-[#141413] transition-colors hover:bg-[#f7f7f5]"
            >
              <User className="h-[18px] w-[18px]" />
              {user && (
                <span className="hidden md:inline text-xs font-semibold max-w-[90px] truncate">
                  {user.name.split(' ')[0]}
                </span>
              )}
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs lg:hidden"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="fixed inset-y-0 left-0 z-50 flex w-full max-w-xs flex-col bg-white p-6 shadow-2xl lg:hidden"
            >
              <div className="flex items-center justify-between pb-6 border-b border-[#ededeb]">
                <Logo />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-[#f7f7f5]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="mt-6 flex flex-col gap-4" aria-label="Mobile navigation">
                <Link to="/" className="text-base font-semibold text-[#141413]">
                  Home
                </Link>
                <Link to="/shop" className="text-base font-semibold text-[#141413]">
                  Shop All
                </Link>
                <Link to="/shop?new=true" className="text-base font-semibold text-[#141413]">
                  New Arrivals
                </Link>
                <Link to="/shop?deals=true" className="text-base font-semibold text-[#141413]">
                  Seasonal Deals
                </Link>
                <Link to="/about" className="text-base font-semibold text-[#141413]">
                  About NEXORA
                </Link>

                <div className="pt-4 border-t border-[#ededeb]">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#6b6b66]">
                    Categories
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {CATEGORIES.map((cat) => (
                      <Link
                        key={cat.id}
                        to={`/shop?category=${cat.slug}`}
                        className="rounded-xl bg-[#f7f7f5] px-3 py-2 text-xs font-medium text-[#141413] hover:bg-[#ededeb]"
                      >
                        {cat.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </nav>

              <div className="mt-auto pt-6 border-t border-[#ededeb] flex flex-col gap-2.5">
                <Link
                  to={user ? '/account' : '/login'}
                  className="flex h-11 items-center justify-center rounded-full bg-[#141413] text-sm font-semibold text-white"
                >
                  {user ? 'My Account' : 'Sign In / Register'}
                </Link>
                <Link
                  to="/wishlist"
                  className="flex h-11 items-center justify-center rounded-full border border-[#e6e6e2] text-sm font-semibold text-[#141413]"
                >
                  Wishlist ({wishlistCount})
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
