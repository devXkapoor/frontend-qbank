import { useEffect, useState } from 'react';
import { api, setToken } from '../api';
import type { Goal, Question } from '../types';
import { QuestionCard } from './QuestionCard';

export function Dashboard({ onLogout }: { onLogout: () => void }) {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [activeGoal, setActiveGoal] = useState<Goal | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [creating, setCreating] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load past goals if the backend exposes GET /goals; ignore if it doesn't.
  useEffect(() => {
    api.listGoals().then(setGoals).catch(() => {});
  }, []);

  async function selectGoal(goal: Goal) {
    setActiveGoal(goal);
    setError(null);
    setQuestions([]);
    try {
      setQuestions(await api.listQuestions(goal.id));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not load questions');
    }
  }

  async function createGoal() {
    if (!title.trim()) return;
    setCreating(true);
    setError(null);
    try {
      const goal = await api.createGoal(title.trim(), description.trim());
      setGoals((g) => [goal, ...g]);
      setTitle('');
      setDescription('');
      await selectGoal(goal);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not create goal');
    } finally {
      setCreating(false);
    }
  }

  async function generate() {
    if (!activeGoal) return;
    setGenerating(true);
    setError(null);
    try {
      const created = await api.generate(activeGoal.id);
      setQuestions((q) => [...q, ...created]);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Generation failed, please retry');
    } finally {
      setGenerating(false);
    }
  }

  function logout() {
    setToken(null);
    onLogout();
  }

  const sorted = [...questions].sort((a, b) => a.difficulty - b.difficulty);

  return (
    <div className="mx-auto max-w-5xl px-5 py-8">
      <header className="mb-8 flex items-center justify-between">
        <h1
          className="text-2xl font-bold tracking-tight"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          qbank
        </h1>
        <button
          onClick={logout}
          className="font-mono text-xs uppercase tracking-wide hover:opacity-70"
          style={{ color: 'var(--color-ink-soft)' }}
        >
          Log out
        </button>
      </header>

      <div className="grid gap-8 md:grid-cols-[300px_1fr]">
        {/* Left: create + pick a goal */}
        <aside>
          <div
            className="rounded-xl border p-5"
            style={{ borderColor: 'var(--color-line)', background: 'var(--color-paper-raised)' }}
          >
            <h2
              className="mb-3 text-sm font-semibold"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              New goal
            </h2>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Razorpay backend interview"
              className="mb-2 w-full rounded-lg border px-3 py-2 text-sm outline-none focus:border-current"
              style={{ borderColor: 'var(--color-line)', background: 'var(--color-paper)' }}
            />
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Topics to focus on (optional)"
              rows={3}
              className="mb-3 w-full resize-none rounded-lg border px-3 py-2 text-sm outline-none focus:border-current"
              style={{ borderColor: 'var(--color-line)', background: 'var(--color-paper)' }}
            />
            <button
              onClick={createGoal}
              disabled={creating || !title.trim()}
              className="w-full rounded-lg py-2 text-sm font-medium transition-opacity disabled:opacity-40"
              style={{ background: 'var(--color-ink)', color: 'var(--color-paper)' }}
            >
              {creating ? 'Creating…' : 'Create goal'}
            </button>
          </div>

          {goals.length > 0 && (
            <nav className="mt-4 space-y-1">
              {goals.map((g) => (
                <button
                  key={g.id}
                  onClick={() => selectGoal(g)}
                  className="block w-full rounded-lg px-3 py-2 text-left text-sm transition-colors"
                  style={{
                    background:
                      activeGoal?.id === g.id ? 'var(--color-paper-raised)' : 'transparent',
                    color:
                      activeGoal?.id === g.id ? 'var(--color-ink)' : 'var(--color-ink-soft)',
                  }}
                >
                  {g.title}
                </button>
              ))}
            </nav>
          )}
        </aside>

        {/* Right: the bank */}
        <main>
          {error && (
            <p
              className="mb-4 rounded-lg border px-3 py-2 text-sm"
              style={{ borderColor: 'var(--color-clay)', color: 'var(--color-clay)' }}
            >
              {error}
            </p>
          )}

          {!activeGoal ? (
            <div
              className="rounded-xl border border-dashed p-10 text-center"
              style={{ borderColor: 'var(--color-line)' }}
            >
              <p className="text-sm" style={{ color: 'var(--color-ink-soft)' }}>
                Create a goal to start building your question bank.
              </p>
            </div>
          ) : (
            <>
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2
                    className="text-lg font-semibold"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {activeGoal.title}
                  </h2>
                  <p className="font-mono text-xs" style={{ color: 'var(--color-ink-soft)' }}>
                    {questions.length} question{questions.length === 1 ? '' : 's'}
                  </p>
                </div>
                <button
                  onClick={generate}
                  disabled={generating}
                  className="rounded-lg px-4 py-2 text-sm font-medium transition-opacity disabled:opacity-50"
                  style={{ background: 'var(--color-spruce)', color: 'var(--color-paper)' }}
                >
                  {generating ? 'Generating…' : 'Generate 5 questions'}
                </button>
              </div>

              {generating && questions.length === 0 && (
                <p className="font-mono text-xs" style={{ color: 'var(--color-ink-soft)' }}>
                  Asking the model for a fresh set — this takes a few seconds.
                </p>
              )}

              <div className="space-y-4">
                {sorted.map((q, i) => (
                  <QuestionCard key={q.id} question={q} index={i} />
                ))}
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
}
