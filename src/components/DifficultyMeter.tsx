const LABELS = ['', 'Warm-up', 'Easy', 'Medium', 'Hard', 'Senior'];

// Filled segments heat from spruce (low) through amber to clay (high).
function colorFor(level: number) {
  if (level <= 2) return 'var(--color-spruce)';
  if (level === 3) return 'var(--color-amber)';
  return 'var(--color-clay)';
}

export function DifficultyMeter({ level }: { level: number }) {
  const fill = colorFor(level);
  return (
    <div className="flex items-center gap-2" title={`Difficulty ${level}/5`}>
      <div className="flex gap-[3px]">
        {[1, 2, 3, 4, 5].map((seg) => (
          <span
            key={seg}
            className="h-3.5 w-1.5 rounded-[2px]"
            style={{
              background: seg <= level ? fill : 'var(--color-line)',
            }}
          />
        ))}
      </div>
      <span
        className="font-mono text-[11px] uppercase tracking-wide"
        style={{ color: 'var(--color-ink-soft)' }}
      >
        {LABELS[level] ?? `L${level}`}
      </span>
    </div>
  );
}
