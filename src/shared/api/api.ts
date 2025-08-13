interface FetchOptions extends RequestInit {
  params?: Record<string, string | number | undefined>;
  baseUrl?: string;
}

export default async function apiFetch<T>(
  path: string,
  options: FetchOptions = {}
): Promise<T> {
  const baseUrl =
    import.meta.env.VITE_PUBLIC_API_ENDPOINT_TARGET || "https://dummyjson.com";

  const url = new URL(path, baseUrl);

  if (options.params) {
    Object.entries(options.params).forEach(([key, value]) => {
      if (value !== undefined) {
        url.searchParams.append(key, String(value));
      }
    });
  }

  const res = await fetch(url.toString(), {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
  });

  if (!res.ok) {
    throw new Error(`Fetch error: ${res.status} ${res.statusText}`);
  }

  return res.json();
}
