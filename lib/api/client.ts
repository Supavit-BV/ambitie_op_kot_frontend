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
  const configured = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8010";
  try {
    const url = new URL(configured);
    const isLocalhostConfig = url.hostname === "localhost" || url.hostname === "127.0.0.1";
    if (isLocalhostConfig && window.location.hostname !== url.hostname) {
      // Opened from another device on the LAN (e.g. http://192.168.x.x:3010):
      // "localhost" in the configured URL would resolve to that visiting
      // device, not the server. Swap in whatever host the browser actually
      // used, keeping the configured port. Real external domains (anything
      // other than localhost/127.0.0.1) are left untouched.
      url.hostname = window.location.hostname;
      return url.origin;
    }
    return configured;
  } catch {
    return configured;
  }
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
