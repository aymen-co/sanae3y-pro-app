// Login session for the app: the JWT and the current user's profile.
// Persisted in localStorage on web so a refresh keeps you logged in;
// kept in memory on native.

import { useSyncExternalStore } from 'react';
import { apiFetch } from './client';

export type SessionUser = { id: number; name: string; phone: string; createdAt?: string };

type Session = { token: string; user: SessionUser } | null;

const STORAGE_KEY = 'sanae3y.session';

function loadInitial(): Session {
  try {
    if (typeof localStorage !== 'undefined') {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw) as Session;
    }
  } catch {}
  return null;
}

let session: Session = loadInitial();
const listeners = new Set<() => void>();

function persist(next: Session) {
  session = next;
  try {
    if (typeof localStorage !== 'undefined') {
      if (next) localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      else localStorage.removeItem(STORAGE_KEY);
    }
  } catch {}
  listeners.forEach((l) => l());
}

export function getSession(): Session {
  return session;
}

export function useSession(): Session {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => session,
  );
}

function normalizePhone(phone: string): string {
  const digits = phone.trim().replace(/[\s-]/g, '');
  return digits.startsWith('+') ? digits : `+20${digits.replace(/^0/, '')}`;
}

export async function login(phone: string, password: string): Promise<SessionUser> {
  const fullPhone = normalizePhone(phone);
  const data = await apiFetch<{ token: string; user: SessionUser }>('/auth/login', {
    method: 'POST',
    body: { phone: fullPhone, password },
  });
  persist({ token: data.token, user: data.user });
  return data.user;
}

export async function register(name: string, phone: string, password: string): Promise<SessionUser> {
  const fullPhone = normalizePhone(phone);
  const data = await apiFetch<{ token: string; user: SessionUser }>('/auth/register', {
    method: 'POST',
    body: { name, phone: fullPhone, password },
  });
  persist({ token: data.token, user: data.user });
  return data.user;
}

export function logout() {
  persist(null);
}
