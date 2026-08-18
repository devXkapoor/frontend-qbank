import { useState } from 'react';
import { api, setToken } from '../api';

export function AuthScreen({ onAuthed }: { onAuthed: () => void }) {
  const [mode, setMode] = useState<'login' | 'signup'>('signup');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit() {
    setError(null);
    setBusy(true);
    try {
      const fn = mode === 'signup' ? api.signup : api.login;
      const { token } = await fn(email.trim(), password);
      setToken(token);
      onAuthed();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-5">
      <div className="w-full max-w-sm">
        <div className="mb-8">
          <h1
            className="text-3xl font-bold tracking-tight"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            qbank
          </h1>
          <p className="mt-2 text-sm" style={{ color: 'var(--color-ink-soft)' }}>
            Turn any goal into a question bank you can study, revise, and drill.
          </p>
        </div>

        <div
          className="rounded-xl border p-6"
          style={{ borderColor: 'var(--color-line)', background: 'var(--color-paper-raised)' }}
        >
          <div className="mb-5 flex gap-1 font-mono text-xs">
            {(['signup', 'login'] as const).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className="rounded-full px-3 py-1 uppercase tracking-wide transition-colors"
                style={{
                  background: mode === m ? 'var(--color-ink)' : 'transparent',
                  color: mode === m ? 'var(--color-paper)' : 'var(--color-ink-soft)',
                }}
              >
                {m === 'signup' ? 'Sign up' : 'Log in'}
              </button>
            ))}
          </div>

          <label className="mb-3 block">
            <span className="mb-1 block text-xs" style={{ color: 'var(--color-ink-soft)' }}>
              Email
            </span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:border-current"
              style={{ borderColor: 'var(--color-line)', background: 'var(--color-paper)' }}
              placeholder="you@example.com"
            />
          </label>

          <label className="mb-5 block">
            <span className="mb-1 block text-xs" style={{ color: 'var(--color-ink-soft)' }}>
              Password
            </span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && submit()}
              className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:border-current"
              style={{ borderColor: 'var(--color-line)', background: 'var(--color-paper)' }}
              placeholder="at least 8 characters"
            />
          </label>

          {error && (
            <p className="mb-4 text-xs" style={{ color: 'var(--color-clay)' }}>
              {error}
            </p>
          )}

          <button
            onClick={submit}
            disabled={busy || !email || password.length < 8}
            className="w-full rounded-lg py-2.5 text-sm font-medium transition-opacity disabled:opacity-40"
            style={{ background: 'var(--color-spruce)', color: 'var(--color-paper)' }}
          >
            {busy ? 'One moment…' : mode === 'signup' ? 'Create account' : 'Log in'}
          </button>
        </div>
      </div>
    </div>
  );
}
