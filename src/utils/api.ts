/**
 * Shared API / fetch helpers.
 *
 * The original bundle scattered raw `fetch()` calls with inconsistent
 * error handling across multiple components.  This module provides a
 * single `apiFetch` wrapper that:
 *   - prepends the base URL
 *   - attaches common headers
 *   - handles HTTP errors uniformly
 *   - supports AbortSignal for cancellation
 */

export class ApiError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

interface FetchOptions extends Omit<RequestInit, "body"> {
  body?: unknown;
  timeout?: number;
}

let _baseUrl = "";

export function setApiBaseUrl(url: string) {
  _baseUrl = url.replace(/\/+$/, "");
}

export async function apiFetch<T = unknown>(
  path: string,
  options: FetchOptions = {},
): Promise<T> {
  const { body, timeout = 30_000, ...init } = options;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);
  if (init.signal) {
    init.signal.addEventListener("abort", () => controller.abort());
  }

  try {
    const response = await fetch(`${_baseUrl}${path}`, {
      ...init,
      signal: controller.signal,
      headers: {
        "Content-Type": "application/json",
        ...init.headers,
      },
      body: body ? JSON.stringify(body) : undefined,
    });

    if (!response.ok) {
      const text = await response.text().catch(() => response.statusText);
      throw new ApiError(response.status, text);
    }

    const contentType = response.headers.get("content-type") ?? "";
    if (contentType.includes("application/json")) {
      return (await response.json()) as T;
    }
    return (await response.text()) as unknown as T;
  } finally {
    clearTimeout(timer);
  }
}
