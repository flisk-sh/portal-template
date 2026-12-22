// Who is signed in. The Worker answers /api/me; nothing about the person is kept in the browser.
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

export interface Person { id: number; login: string }
/** undefined: not known yet. null: signed out. */
type Who = Person | null | undefined;

const Session = createContext<{ who: Who; signOut: () => Promise<void> }>({ who: undefined, signOut: async () => {} });

export const signInUrl = (next = location.pathname + location.search) => `/auth/start?next=${encodeURIComponent(next)}`;
export const switchUrl = '/auth/start?switch=1&next=%2F';

/** One call to this portal's own API. An error always carries words a person can read. */
export async function call<T>(path: string, init: { method?: string; body?: unknown; as?: Person | null } = {}): Promise<T> {
  let res: Response;
  const headers: Record<string, string> = {};
  if (init.body !== undefined) headers['content-type'] = 'application/json';
  // The page says which account it was opened with, so an old tab cannot act for an account that was switched to later.
  if (init.as) headers['x-flisk-account'] = String(init.as.id);
  try {
    res = await fetch(path, { method: init.method ?? 'GET', headers, body: init.body === undefined ? undefined : JSON.stringify(init.body) });
  } catch {
    throw new Error('No connection. Check your network and try again.');
  }
  const body = await res.json().catch(() => ({})) as T & { error?: string };
  if (!res.ok) throw new Error(body.error || `The server answered ${res.status}.`);
  return body;
}

export function SessionProvider({ children }: { children: ReactNode }) {
  const [who, setWho] = useState<Who>(undefined);
  useEffect(() => {
    call<{ id: number | null; login: string | null }>('/api/me').then(
      (me) => setWho(me.id && me.login ? { id: me.id, login: me.login } : null),
      () => setWho(null),
    );
  }, []);
  const signOut = useCallback(async () => { await call('/auth/logout', { method: 'POST' }); location.assign('/'); }, []);
  const value = useMemo(() => ({ who, signOut }), [who, signOut]);
  return <Session value={value}>{children}</Session>;
}
export const useSession = () => useContext(Session);
