import type { PropertyApi } from "../types/propertyApi.ts";

export function sortStays(items: PropertyApi[], params: URLSearchParams) {
  const order = params.get("sort");
  const matches = [...items];
  if (order === "low") matches.sort((a, b) => a.price_per_night - b.price_per_night);
  if (order === "high") matches.sort((a, b) => b.price_per_night - a.price_per_night);
  if (order === "rating") matches.sort((a, b) => b.rating - a.rating);

  return paginateStays(matches, params);
}

export function paginateStays(matches: PropertyApi[], params: URLSearchParams) {
  const size = 6;
  const pages = Math.ceil(matches.length / size);
  const page = Math.max(1, Math.min(pages, Math.floor(Number(params.get("page"))) || 1));
  return { page, pages, total: matches.length, items: matches.slice((page - 1) * size, page * size) };
}
