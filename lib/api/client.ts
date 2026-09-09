function getApiBaseUrl(): string {
  // Server-side (Server Components, SSR) runs inside the frontend container
  // itself: when the backend lives in a separate docker-compose project,
  // "localhost" would resolve to the frontend container, not the host, so an
  // internal override is needed there. The browser always uses the public URL.
  if (typeof window === "undefined") {
    return (
      process.env.API_URL_INTERNAL ?? process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8010"
    );
  }
  return process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8010";
}

type RequestOptions = Omit<RequestInit, "body"> & {
  body?: unknown;
  accessToken?: string;
};

/**
 * Minimal fetch wrapper for the FastAPI backend. Once the backend publishes
 * its OpenAPI schema, generate a typed client (e.g. via `openapi-typescript`)
 * into `lib/api/generated/` and route calls through this wrapper for auth
 * headers and error handling.
 */
export async function apiFetch<T>(
  path: string,
  { accessToken, headers, body, ...options }: RequestOptions = {},
): Promise<T> {
  const response = await fetch(`${getApiBaseUrl()}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
      ...headers,
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  if (!response.ok) {
    throw new Error(`API request failed: ${response.status} ${response.statusText}`);
  }

  return response.json() as Promise<T>;
}
