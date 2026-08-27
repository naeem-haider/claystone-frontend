// lib/strapi/fetch-api.ts
import qs from "qs";

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL as string;

export async function fetchAPI<T>(
  path: string,
  params: Record<string, unknown> = {},
  options: { next?: NextFetchRequestConfig; cache?: RequestCache } = {}
): Promise<T> {
  const query = qs.stringify(params, { encodeValuesOnly: true });
  const url = `${STRAPI_URL}/api${path}${query ? `?${query}` : ""}`;

  const res = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  if (!res.ok) {
    throw new Error(`Strapi fetch failed: ${res.status} ${res.statusText} — ${url}`);
  }

  const json = await res.json();
  return json.data as T;
}