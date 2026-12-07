import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { LogOut, Package, Settings, User as UserIcon } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';
import { useToastStore } from '../store/useToastStore';
import { formatPrice, cn } from '../utils/format';

export function AccountPage() {
  const { user, orders, logout, updateProfile } = useAuthStore();
  const showToast = useToastStore((s) => s.showToast);

  const [tab, setTab] = useState<'profile' | 'orders' | 'settings'>('profile');
  const [nameInput, setNameInput] = useState(user?.name || '');
  const [phoneInput, setPhoneInput] = useState(user?.phone || '');

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ name: nameInput.trim(), phone: phoneInput.trim() });
    showToast({
      type: 'success',
      title: 'Profile Updated',
    });
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 border-b border-[#ededeb] pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#6b6b66]">
            Member Dashboard
          </p>
          <h1 className="mt-1.5 font-display text-3xl font-bold text-[#141413]">
            Welcome, {user.name}
          </h1>
        </div>
        <button
          type="button"
          onClick={() => {
            logout();
            showToast({ type: 'info', title: 'Signed out' });
          }}
          className="inline-flex items-center gap-2 rounded-full border border-[#e6e6e2] px-5 py-2 text-xs font-semibold text-[#141413] hover:bg-[#f7f7f5] cursor-pointer"
        >
          <LogOut className="h-3.5 w-3.5" />
          Sign Out
        </button>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-12">
        {/* Sidebar Tabs */}
        <aside className="md:col-span-3 space-y-1.5">
          {[
            { id: 'profile' as const, label: 'Profile', icon: UserIcon },
            { id: 'orders' as const, label: `Order History (${orders.length})`, icon: Package },
            { id: 'settings' as const, label: 'Settings', icon: Settings },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={cn(
                  'flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors cursor-pointer',
                  tab === item.id
                    ? 'bg-[#141413] text-white'
                    : 'text-[#6b6b66] hover:bg-[#f7f7f5] hover:text-[#141413]'
                )}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </button>
            );
          })}
        </aside>

        {/* Tab Content */}
        <div className="md:col-span-9">
          {tab === 'profile' && (
            <form
              onSubmit={handleSaveProfile}
              className="rounded-3xl border border-[#ededeb] bg-white p-6 sm:p-8 space-y-5"
            >
              <h2 className="font-display text-lg font-bold text-[#141413]">
                Personal Information
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-[#141413]">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    className="mt-1.5 h-11 w-full rounded-xl border border-[#e6e6e2] px-3.5 text-sm focus:border-[#141413] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#141413]">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={user.email}
                    disabled
                    className="mt-1.5 h-11 w-full rounded-xl border border-[#ededeb] bg-[#fafaf9] px-3.5 text-sm text-[#6b6b66]"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#141413]">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={phoneInput}
                    onChange={(e) => setPhoneInput(e.target.value)}
                    className="mt-1.5 h-11 w-full rounded-xl border border-[#e6e6e2] px-3.5 text-sm focus:border-[#141413] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#141413]">
                    Member Since
                  </label>
                  <input
                    type="text"
                    value={user.memberSince}
                    disabled
                    className="mt-1.5 h-11 w-full rounded-xl border border-[#ededeb] bg-[#fafaf9] px-3.5 text-sm text-[#6b6b66]"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="rounded-full bg-[#141413] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#2a2a28] cursor-pointer"
              >
                Save Changes
              </button>
            </form>
          )}

          {tab === 'orders' && (
            <div className="space-y-4">
              {orders.length === 0 ? (
                <div className="rounded-3xl border border-dashed border-[#e6e6e2] p-12 text-center">
                  <p className="font-semibold text-[#141413]">No orders yet</p>
                  <Link
                    to="/shop"
                    className="mt-4 inline-flex rounded-full bg-[#141413] px-6 py-2.5 text-xs font-semibold text-white"
                  >
                    Start Shopping
                  </Link>
                </div>
              ) : (
                orders.map((order) => (
                  <div
                    key={order.id}
                    className="rounded-3xl border border-[#ededeb] bg-white p-6 space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ededeb] pb-4">
                      <div>
                        <p className="font-display text-sm font-bold text-[#141413]">
                          Order {order.id}
                        </p>
                        <p className="text-xs text-[#6b6b66]">Placed on {order.date}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                          {order.status}
                        </span>
                        <span className="text-sm font-bold tabular-nums text-[#141413]">
                          {formatPrice(order.total)}
                        </span>
                      </div>
                    </div>

                    <ul className="space-y-3">
                      {order.items.map((item, idx) => (
                        <li key={idx} className="flex items-center gap-3">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-12 w-12 rounded-xl object-cover bg-[#f7f7f5]"
                          />
                          <div className="flex-1 text-sm">
                            <p className="font-semibold text-[#141413]">{item.name}</p>
                            <p className="text-xs text-[#6b6b66]">
                              Qty: {item.quantity} · {formatPrice(item.price)}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))
              )}
            </div>
          )}

          {tab === 'settings' && (
            <div className="rounded-3xl border border-[#ededeb] bg-white p-6 sm:p-8 space-y-5">
              <h2 className="font-display text-lg font-bold text-[#141413]">
                Preferences & Notifications
              </h2>
              <label className="flex items-center justify-between rounded-2xl border border-[#ededeb] p-4 cursor-pointer">
                <div>
                  <p className="text-sm font-semibold text-[#141413]">
                    Editorial Newsletter
                  </p>
                  <p className="text-xs text-[#6b6b66]">
                    Early access to seasonal drops and curated guides.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={user.preferences.newsletter}
                  onChange={(e) =>
                    updateProfile({
                      preferences: {
                        ...user.preferences,
                        newsletter: e.target.checked,
                      },
                    })
                  }
                  className="h-4 w-4 accent-[#141413]"
                />
              </label>

              <label className="flex items-center justify-between rounded-2xl border border-[#ededeb] p-4 cursor-pointer">
                <div>
                  <p className="text-sm font-semibold text-[#141413]">
                    Order & Shipping Alerts
                  </p>
                  <p className="text-xs text-[#6b6b66]">
                    Receive real-time dispatch and delivery notifications.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={user.preferences.orderUpdates}
                  onChange={(e) =>
                    updateProfile({
                      preferences: {
                        ...user.preferences,
                        orderUpdates: e.target.checked,
                      },
                    })
                  }
                  className="h-4 w-4 accent-[#141413]"
                />
              </label>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
