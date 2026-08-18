import { useState } from 'react';
import { getToken } from './api';
import { AuthScreen } from './components/AuthScreen';
import { Dashboard } from './components/Dashboard';

export default function App() {
  const [authed, setAuthed] = useState(() => Boolean(getToken()));

  return authed ? (
    <Dashboard onLogout={() => setAuthed(false)} />
  ) : (
    <AuthScreen onAuthed={() => setAuthed(true)} />
  );
}
