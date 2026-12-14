export interface SupabaseConfig {
  url: string;
  anonKey: string;
  source: 'env' | 'local' | 'none';
}

const SUPABASE_CFG_KEY = 'pb_supabase_config_v1';
const SUPABASE_TOKEN_KEY = 'pb_supabase_access_token_v1';
export const DEFAULT_SUPABASE_URL = 'https://stgrnywgndchcvrxjxuq.supabase.co';

export function getSupabaseConfig(): SupabaseConfig {
  const viteEnv = (import.meta as unknown as { env?: Record<string, string | undefined> }).env;
  const envUrl = viteEnv?.VITE_SUPABASE_URL?.trim() || '';
  const envKey = viteEnv?.VITE_SUPABASE_ANON_KEY?.trim() || '';
  if (envUrl && envKey) {
    return { url: envUrl.replace(/\/+$/, ''), anonKey: envKey, source: 'env' };
  }
  try {
    const raw = localStorage.getItem(SUPABASE_CFG_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as { url?: string; anonKey?: string };
      if (parsed.url?.trim() && parsed.anonKey?.trim()) {
        return {
          url: parsed.url.trim().replace(/\/+$/, ''),
          anonKey: parsed.anonKey.trim(),
          source: 'local',
        };
      }
    }
  } catch {
    // ignore storage errors
  }
  return { url: DEFAULT_SUPABASE_URL, anonKey: '', source: 'none' };
}

export function isSupabaseConfigured(): boolean {
  const cfg = getSupabaseConfig();
  return Boolean(cfg.url && cfg.anonKey);
}

export function saveSupabaseConfig(url: string, anonKey: string): void {
  try {
    if (!url.trim() || !anonKey.trim()) {
      localStorage.removeItem(SUPABASE_CFG_KEY);
      return;
    }
    localStorage.setItem(
      SUPABASE_CFG_KEY,
      JSON.stringify({ url: url.trim().replace(/\/+$/, ''), anonKey: anonKey.trim() })
    );
  } catch {
    // ignore
  }
}

export function getStoredAuthToken(): string | null {
  try {
    return localStorage.getItem(SUPABASE_TOKEN_KEY);
  } catch {
    return null;
  }
}

export function clearStoredAuthToken(): void {
  try {
    localStorage.removeItem(SUPABASE_TOKEN_KEY);
  } catch {
    // ignore
  }
}

function buildHeaders(cfg: SupabaseConfig, extra?: Record<string, string>): Record<string, string> {
  const token = getStoredAuthToken();
  return {
    apikey: cfg.anonKey,
    Authorization: `Bearer ${token || cfg.anonKey}`,
    'Content-Type': 'application/json',
    ...extra,
  };
}

export async function testSupabaseConnection(): Promise<{
  ok: boolean;
  message: string;
}> {
  const cfg = getSupabaseConfig();
  if (!cfg.url || !cfg.anonKey) {
    return { ok: false, message: 'Supabase URL and Anon Key are not configured yet.' };
  }
  try {
    const res = await fetch(`${cfg.url}/rest/v1/site_settings?select=id&limit=1`, {
      headers: buildHeaders(cfg),
    });
    if (res.ok) {
      return { ok: true, message: 'Connected to Supabase PostgreSQL (site_settings reachable).' };
    }
    const text = await res.text();
    if (res.status === 404 || text.includes('does not exist')) {
      return {
        ok: false,
        message: 'Supabase reachable, but schema tables are missing. Run supabase_airaboost_schema.sql in SQL Editor.',
      };
    }
    return { ok: false, message: `Supabase HTTP ${res.status}: ${text.slice(0, 140)}` };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : 'Network error connecting to Supabase.',
    };
  }
}

export async function supabaseSignUp(
  email: string,
  password: string,
  name: string
): Promise<{ ok: boolean; error?: string; needsEmailConfirm?: boolean }> {
  const cfg = getSupabaseConfig();
  if (!cfg.url || !cfg.anonKey) return { ok: false, error: 'Supabase not configured.' };
  try {
    const res = await fetch(`${cfg.url}/auth/v1/signup`, {
      method: 'POST',
      headers: buildHeaders(cfg),
      body: JSON.stringify({
        email,
        password,
        data: { name },
      }),
    });
    const data = (await res.json()) as {
      access_token?: string;
      user?: { id?: string; email?: string };
      error_description?: string;
      msg?: string;
    };
    if (!res.ok) {
      return { ok: false, error: data.error_description || data.msg || 'Signup failed.' };
    }
    if (data.access_token) {
      try {
        localStorage.setItem(SUPABASE_TOKEN_KEY, data.access_token);
      } catch {
        // ignore
      }
    }
    await supabaseUpsertRow('profiles', {
      email: email.toLowerCase(),
      name: name.trim() || email.split('@')[0],
      role: 'user',
      status: 'active',
      provider: 'supabase',
    });
    return { ok: true, needsEmailConfirm: !data.access_token };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Network error.' };
  }
}

export async function supabaseSignIn(
  email: string,
  password: string
): Promise<{ ok: boolean; error?: string }> {
  const cfg = getSupabaseConfig();
  if (!cfg.url || !cfg.anonKey) return { ok: false, error: 'Supabase not configured.' };
  try {
    const res = await fetch(`${cfg.url}/auth/v1/token?grant_type=password`, {
      method: 'POST',
      headers: buildHeaders(cfg),
      body: JSON.stringify({ email, password }),
    });
    const data = (await res.json()) as {
      access_token?: string;
      error_description?: string;
      msg?: string;
    };
    if (!res.ok || !data.access_token) {
      return {
        ok: false,
        error: data.error_description || data.msg || 'Invalid email or password.',
      };
    }
    try {
      localStorage.setItem(SUPABASE_TOKEN_KEY, data.access_token);
    } catch {
      // ignore
    }
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Network error.' };
  }
}

export async function supabaseUpsertRow(
  table: string,
  row: Record<string, unknown>
): Promise<boolean> {
  const cfg = getSupabaseConfig();
  if (!cfg.url || !cfg.anonKey) return false;
  try {
    const res = await fetch(`${cfg.url}/rest/v1/${table}`, {
      method: 'POST',
      headers: buildHeaders(cfg, {
        Prefer: 'resolution=merge-duplicates,return=minimal',
      }),
      body: JSON.stringify(row),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function supabaseFetchTable<T>(
  table: string,
  orderBy?: string
): Promise<T[] | null> {
  const cfg = getSupabaseConfig();
  if (!cfg.url || !cfg.anonKey) return null;
  try {
    const query = orderBy ? `?select=*&order=${encodeURIComponent(orderBy)}` : '?select=*';
    const res = await fetch(`${cfg.url}/rest/v1/${table}${query}`, {
      headers: buildHeaders(cfg),
    });
    if (!res.ok) return null;
    return (await res.json()) as T[];
  } catch {
    return null;
  }
}

export async function supabaseUpdateRow(
  table: string,
  matchColumn: string,
  matchValue: string | number,
  patch: Record<string, unknown>
): Promise<boolean> {
  const cfg = getSupabaseConfig();
  if (!cfg.url || !cfg.anonKey) return false;
  try {
    const res = await fetch(
      `${cfg.url}/rest/v1/${table}?${encodeURIComponent(matchColumn)}=eq.${encodeURIComponent(String(matchValue))}`,
      {
        method: 'PATCH',
        headers: buildHeaders(cfg, { Prefer: 'return=minimal' }),
        body: JSON.stringify(patch),
      }
    );
    return res.ok;
  } catch {
    return false;
  }
}

export async function supabaseDeleteRow(
  table: string,
  matchColumn: string,
  matchValue: string | number
): Promise<boolean> {
  const cfg = getSupabaseConfig();
  if (!cfg.url || !cfg.anonKey) return false;
  try {
    const res = await fetch(
      `${cfg.url}/rest/v1/${table}?${encodeURIComponent(matchColumn)}=eq.${encodeURIComponent(String(matchValue))}`,
      {
        method: 'DELETE',
        headers: buildHeaders(cfg),
      }
    );
    return res.ok;
  } catch {
    return false;
  }
}
