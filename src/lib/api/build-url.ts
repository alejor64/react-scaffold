type QueryParamValue = string | number | boolean | string[] | null | undefined;

export type QueryParams = Record<string, QueryParamValue>;

export function buildUrl<T extends { [K in keyof T]: QueryParamValue }>(
  path: string,
  params?: T | URLSearchParams,
): string {
  if (!params) return path;

  if (params instanceof URLSearchParams) {
    const query = params.toString();
    return query ? `${path}?${query}` : path;
  }

  const searchParams = new URLSearchParams();

  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null || value === "") continue;

    if (Array.isArray(value)) {
      for (const item of value) {
        if (item) searchParams.append(key, item);
      }
    } else {
      searchParams.append(key, String(value));
    }
  }

  const query = searchParams.toString();
  return query ? `${path}?${query}` : path;
}
