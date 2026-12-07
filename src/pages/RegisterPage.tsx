import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { mockAuthService } from '../services/mockAuth';
import { useAuthStore } from '../store/useAuthStore';
import { useToastStore } from '../store/useToastStore';

export function RegisterPage() {
  const navigate = useNavigate();
  const loginSuccess = useAuthStore((s) => s.loginSuccess);
  const showToast = useToastStore((s) => s.showToast);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    const res = mockAuthService.register(name, email, password);
    if (res.error || !res.user) {
      setError(res.error || 'Registration failed.');
      return;
    }
    loginSuccess(res.user);
    showToast({
      type: 'success',
      title: 'Account Created',
      description: 'Welcome to NEXORA.',
    });
    navigate('/account');
  };

  return (
    <div className="mx-auto max-w-md px-4 py-16 sm:px-6">
      <div className="rounded-3xl border border-[#e6e6e2] bg-white p-8 shadow-xs">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#6b6b66]">
          Join NEXORA
        </p>
        <h1 className="mt-1.5 font-display text-2xl font-bold text-[#141413]">
          Create Account
        </h1>
        <p className="mt-1 text-xs text-[#6b6b66]">
          Saved locally using frontend mock authentication.
        </p>

        {error && (
          <div className="mt-4 rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-xs text-rose-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="text-xs font-semibold text-[#141413]">Full Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Jordan Lee"
              className="mt-1.5 h-11 w-full rounded-xl border border-[#e6e6e2] px-3.5 text-sm focus:border-[#141413] focus:outline-none"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-[#141413]">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="jordan@example.com"
              className="mt-1.5 h-11 w-full rounded-xl border border-[#e6e6e2] px-3.5 text-sm focus:border-[#141413] focus:outline-none"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-[#141413]">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 6 characters"
              className="mt-1.5 h-11 w-full rounded-xl border border-[#e6e6e2] px-3.5 text-sm focus:border-[#141413] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="h-11 w-full rounded-full bg-[#141413] text-sm font-semibold text-white hover:bg-[#2a2a28] cursor-pointer"
          >
            Create Account
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-[#6b6b66]">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-[#141413] hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
