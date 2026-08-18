import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import type { Question } from '../types';
import { DifficultyMeter } from './DifficultyMeter';

const TYPE_LABEL: Record<Question['type'], string> = {
  mcq: 'Multiple choice',
  short: 'Short answer',
  coding: 'Coding',
  conceptual: 'Conceptual',
};

export function QuestionCard({ question, index }: { question: Question; index: number }) {
  const [revealed, setRevealed] = useState(false);

  return (
    <article
      className="rounded-xl border p-5 sm:p-6"
      style={{ borderColor: 'var(--color-line)', background: 'var(--color-paper-raised)' }}
    >
      <header className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span
            className="font-mono text-xs"
            style={{ color: 'var(--color-ink-soft)' }}
          >
            {String(index + 1).padStart(2, '0')}
          </span>
          <span
            className="rounded-full px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wide"
            style={{ background: 'var(--color-paper)', color: 'var(--color-spruce-deep)' }}
          >
            {TYPE_LABEL[question.type]}
          </span>
        </div>
        <DifficultyMeter level={question.difficulty} />
      </header>

      <div className="md text-[15px] leading-relaxed" style={{ color: 'var(--color-ink)' }}>
        <ReactMarkdown>{question.prompt}</ReactMarkdown>
      </div>

      {question.tags.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {question.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-[11px]"
              style={{ color: 'var(--color-ink-soft)' }}
            >
              #{tag}
            </span>
          ))}
        </div>
      )}

      <button
        onClick={() => setRevealed((v) => !v)}
        className="mt-4 font-mono text-xs underline underline-offset-4 transition-opacity hover:opacity-70"
        style={{ color: 'var(--color-spruce)' }}
      >
        {revealed ? 'Hide answer' : 'Reveal answer'}
      </button>

      {revealed && (
        <div
          className="mt-4 border-t pt-4"
          style={{ borderColor: 'var(--color-line)' }}
        >
          <div className="md text-[14px] leading-relaxed">
            <ReactMarkdown>{question.answer}</ReactMarkdown>
          </div>
          <p
            className="mt-3 font-mono text-[11px] uppercase tracking-wide"
            style={{ color: 'var(--color-ink-soft)' }}
          >
            Why
          </p>
          <div
            className="md mt-1 text-[13px] leading-relaxed"
            style={{ color: 'var(--color-ink-soft)' }}
          >
            <ReactMarkdown>{question.explanation}</ReactMarkdown>
          </div>
        </div>
      )}
    </article>
  );
}
