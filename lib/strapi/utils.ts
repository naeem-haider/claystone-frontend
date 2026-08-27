export function getStrapiMedia(url: string): string {
  if (url.startsWith("http")) return url;

  return `${process.env.NEXT_PUBLIC_STRAPI_URL ?? ""}${url}`;
}