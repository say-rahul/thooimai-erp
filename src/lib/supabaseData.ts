const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL?.replace(/\/$/, "");
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

export class SupabaseDataError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "SupabaseDataError";
  }
}

async function request(path: string, init?: RequestInit): Promise<Response> {
  if (!isSupabaseConfigured) {
    throw new SupabaseDataError(
      "Supabase is not configured. Copy .env.example to .env and add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.",
    );
  }

  const response = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
    ...init,
    headers: {
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      Accept: "application/json",
      ...init?.headers,
    },
  });

  if (!response.ok) {
    if (response.status === 401 || response.status === 403) {
      throw new SupabaseDataError(
        "Supabase denied this read. Check the anon key and the table's Row Level Security SELECT policy.",
      );
    }
    const detail = await response.text();
    throw new SupabaseDataError(detail || `Supabase request failed (${response.status}).`);
  }

  return response;
}

export async function selectRows<T>(
  table: string,
  query: Record<string, string> = {},
): Promise<T[]> {
  const params = new URLSearchParams({ select: "*", ...query });
  const response = await request(`${table}?${params.toString()}`);
  return (await response.json()) as T[];
}

export async function countRows(table: string, filters: Record<string, string> = {}): Promise<number> {
  const params = new URLSearchParams({ select: "id", limit: "1", ...filters });
  const response = await request(`${table}?${params.toString()}`, {
    method: "GET",
    headers: { Prefer: "count=exact", Range: "0-0" },
  });
  const total = response.headers.get("content-range")?.split("/")[1];
  if (!total || total === "*") {
    throw new SupabaseDataError(`Supabase did not return an exact count for ${table}.`);
  }
  return Number(total);
}

export function friendlyError(error: unknown): string {
  return error instanceof Error ? error.message : "An unexpected error occurred while loading Supabase data.";
}
