import { useState } from 'react';
import { Link } from 'react-router-dom';
import { mockAuthService } from '../services/mockAuth';

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [feedback, setFeedback] = useState<{ success: boolean; message: string } | null>(
    null
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = mockAuthService.requestPasswordReset(email);
    setFeedback(res);
  };

  return (
    <div className="mx-auto max-w-md px-4 py-16 sm:px-6">
      <div className="rounded-3xl border border-[#e6e6e2] bg-white p-8 shadow-xs">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#6b6b66]">
          Account Recovery
        </p>
        <h1 className="mt-1.5 font-display text-2xl font-bold text-[#141413]">
          Reset Password
        </h1>
        <p className="mt-1 text-xs text-[#6b6b66]">
          Enter your email address to simulate a password reset request.
        </p>

        {feedback && (
          <div
            className={`mt-4 rounded-xl border px-4 py-3 text-xs ${
              feedback.success
                ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                : 'border-rose-200 bg-rose-50 text-rose-700'
            }`}
          >
            {feedback.message}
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
              placeholder="alex@nexora.store"
              className="mt-1.5 h-11 w-full rounded-xl border border-[#e6e6e2] px-3.5 text-sm focus:border-[#141413] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="h-11 w-full rounded-full bg-[#141413] text-sm font-semibold text-white hover:bg-[#2a2a28] cursor-pointer"
          >
            Send Reset Link
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-[#6b6b66]">
          Remembered your password?{' '}
          <Link to="/login" className="font-semibold text-[#141413] hover:underline">
            Back to Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}
