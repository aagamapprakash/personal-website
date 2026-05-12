import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';

export default function Signup() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [needsConfirmation, setNeedsConfirmation] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const { data, error: authError } = await supabase.auth.signUp({ email, password });

    if (authError) {
      setError(authError.message);
      setLoading(false);
    } else if (data.session) {
      navigate('/resume');
    } else {
      setNeedsConfirmation(true);
      setLoading(false);
    }
  };

  const inputClass =
    'w-full px-4 py-3 bg-canyon-night/60 border border-sandstone/15 text-desert-cream text-body font-light placeholder:text-sandstone/35 focus:outline-none focus:border-mesa-gold/60 transition-colors duration-200';

  if (needsConfirmation) {
    return (
      <div className="min-h-screen bg-canyon-night flex items-center justify-center px-6">
        <div className="w-full max-w-sm">
          <a
            href="/"
            className="block font-serif text-2xl text-desert-cream tracking-wide mb-10 hover:opacity-70 transition-opacity duration-200"
          >
            AP
          </a>
          <h1 className="font-serif font-normal text-heading text-desert-cream mb-4">
            Check your inbox
          </h1>
          <p className="text-body font-light text-sandstone/70 mb-8">
            We sent a confirmation link to <span className="text-desert-cream">{email}</span>.
            Click it to activate your account, then log in.
          </p>
          <Link
            to="/login"
            className="text-mesa-gold hover:text-mesa-gold/80 text-body font-light transition-colors duration-200"
          >
            Go to login →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-canyon-night flex items-center justify-center px-6">
      <div className="w-full max-w-sm">
        <a
          href="/"
          className="block font-serif text-2xl text-desert-cream tracking-wide mb-10 hover:opacity-70 transition-opacity duration-200"
        >
          AP
        </a>

        <p className="text-eyebrow uppercase font-sans font-medium text-sandstone/60 tracking-widest mb-2">
          Create account
        </p>
        <h1 className="font-serif font-normal text-heading text-desert-cream mb-8">
          Sign up
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="email"
            placeholder="Email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className={inputClass}
          />
          <input
            type="password"
            placeholder="Password"
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
            className={inputClass}
          />

          {error && (
            <p className="text-terracotta text-body font-light">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="btn-press mt-2 px-6 py-3 bg-terracotta text-desert-cream text-eyebrow uppercase font-medium tracking-wider hover:bg-terracotta/85 disabled:opacity-50 transition-colors duration-200"
          >
            {loading ? 'Creating account…' : 'Create account'}
          </button>
        </form>

        <p className="mt-8 text-body font-light text-sandstone/60">
          Already have an account?{' '}
          <Link
            to="/login"
            className="text-mesa-gold hover:text-mesa-gold/80 transition-colors duration-200"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
