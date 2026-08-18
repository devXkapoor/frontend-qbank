import type { Goal, Question } from './types';

const BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:3000';

let token: string | null = localStorage.getItem('qbank_token');

export function getToken() {
  return token;
}

export function setToken(value: string | null) {
  token = value;
  if (value) localStorage.setItem('qbank_token', value);
  else localStorage.removeItem('qbank_token');
}


async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const hasBody = options.body != null;
  const res = await fetch(`${BASE}${path}`, {
    ...options,
    headers: {
    ...(hasBody ? { 'content-type': 'application/json' } : {}),
      ...(token ? { authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    const message =
      typeof body?.error === 'string' ? body.error : `Request failed (${res.status})`;
    throw new Error(message);
  }
  return body as T;
}

export const api = {
  signup: (email: string, password: string) =>
    request<{ token: string }>('/auth/signup', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  login: (email: string, password: string) =>
    request<{ token: string }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  // Optional: only works once the backend exposes GET /goals (see the note in
  // the README). If it 404s, the app just starts with an empty goal list.
  listGoals: () => request<Goal[]>('/goals'),

  createGoal: (title: string, description: string) =>
    request<Goal>('/goals', {
      method: 'POST',
      body: JSON.stringify({ title, description }),
    }),

  generate: (goalId: string) =>
    request<Question[]>(`/goals/${goalId}/generate`, { method: 'POST' }),

  listQuestions: (goalId: string) => request<Question[]>(`/goals/${goalId}/questions`),
};
