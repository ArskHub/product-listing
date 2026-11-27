export const API_BASE_URL = "https://dummyjson.com";

const REQUEST_TIMEOUT_MS = 10_000;

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

type QueryValue = string | number | undefined | null;

export function buildApiUrl(path: string, query: Record<string, QueryValue> = {}): string {
  const url = new URL(path, API_BASE_URL);
  for (const [key, value] of Object.entries(query)) {
    if (value !== undefined && value !== null && value !== "") {
      url.searchParams.set(key, String(value));
    }
  }
  return url.toString();
}

/**
 * Thin wrapper around `fetch` that applies a timeout and turns non-2xx
 * responses and network failures into a typed `ApiError`.
 */
export async function fetchJson<T>(url: string): Promise<T> {
  let response: Response;
  try {
    response = await fetch(url, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
  } catch (cause) {
    const reason = cause instanceof Error && cause.name === "TimeoutError" ? "timed out" : "failed";
    throw new ApiError(`Request to ${url} ${reason}`, 0);
  }

  if (!response.ok) {
    throw new ApiError(`Request to ${url} failed with status ${response.status}`, response.status);
  }

  return (await response.json()) as T;
}
