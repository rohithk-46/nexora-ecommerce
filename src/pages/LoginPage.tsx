import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { mockAuthService } from '../services/mockAuth';
import { useAuthStore } from '../store/useAuthStore';
import { useToastStore } from '../store/useToastStore';

export function LoginPage() {
  const navigate = useNavigate();
  const loginSuccess = useAuthStore((s) => s.loginSuccess);
  const showToast = useToastStore((s) => s.showToast);

  const [email, setEmail] = useState('alex@nexora.store');
  const [password, setPassword] = useState('nexora123');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const res = mockAuthService.login(email, password);
    if (res.error || !res.user) {
      setError(res.error || 'Unable to sign in.');
      return;
    }
    loginSuccess(res.user);
    showToast({
      type: 'success',
      title: `Welcome back, ${res.user.name.split(' ')[0]}`,
    });
    navigate('/account');
  };

  return (
    <div className="mx-auto max-w-md px-4 py-16 sm:px-6">
      <div className="rounded-3xl border border-[#e6e6e2] bg-white p-8 shadow-xs">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#6b6b66]">
          NEXORA Member
        </p>
        <h1 className="mt-1.5 font-display text-2xl font-bold text-[#141413]">
          Sign In
        </h1>
        <p className="mt-1 text-xs text-[#6b6b66]">
          Frontend mock authentication is active. Demo credentials are pre-filled.
        </p>

        {error && (
          <div className="mt-4 rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-xs text-rose-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="text-xs font-semibold text-[#141413]">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5 h-11 w-full rounded-xl border border-[#e6e6e2] px-3.5 text-sm focus:border-[#141413] focus:outline-none"
            />
          </div>
          <div>
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-[#141413]">Password</label>
              <Link
                to="/forgot-password"
                className="text-xs font-medium text-[#6b6b66] hover:text-[#141413]"
              >
                Forgot password?
              </Link>
            </div>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1.5 h-11 w-full rounded-xl border border-[#e6e6e2] px-3.5 text-sm focus:border-[#141413] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="h-11 w-full rounded-full bg-[#141413] text-sm font-semibold text-white hover:bg-[#2a2a28] cursor-pointer"
          >
            Sign In
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-[#6b6b66]">
          New to NEXORA?{' '}
          <Link to="/register" className="font-semibold text-[#141413] hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}
