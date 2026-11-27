/**
 * JSON-RPC-safe sentinel distinguishing an explicit PostgreSQL JSON/JSONB `null`
 * value from a SQL `NULL` (such as a missing JSON key or NULL column).
 */
export const JSON_NULL_SENTINEL = Object.freeze({
  __postbird_json_null__: true as const,
});

export function isJsonNull(val: any): boolean {
  return Boolean(val && typeof val === "object" && (val as any).__postbird_json_null__ === true);
}

export function unwrapJsonNull<T>(val: T): T | null {
  return isJsonNull(val) ? null : val;
}

export function unwrapJsonNullDeep(val: any): any {
  if (isJsonNull(val)) {
    return null;
  }
  if (Array.isArray(val)) {
    return val.map(unwrapJsonNullDeep);
  }
  return val;
}
