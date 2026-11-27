/**
 * Postbird CSV utilities for escaping, formatting, and serializing query results.
 */

import { isJsonNull, unwrapJsonNullDeep } from './json_null';

export function escapeCsv(val: any): string {
  if (val === null || val === undefined) return '';
  if (isJsonNull(val)) return 'null';
  const normalized = Array.isArray(val) ? unwrapJsonNullDeep(val) : val;
  const str = (normalized && typeof normalized.toISOString === 'function')
    ? normalized.toISOString()
    : (Array.isArray(normalized) ? JSON.stringify(normalized) : String(normalized));
  if (str.includes(',') || str.includes('"') || str.includes('\n') || str.includes('\r')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function toCsvRow(arr: any[]): string {
  return arr.map(escapeCsv).join(',') + '\n';
}

export function serializeToCsv(columns: string[], rows: any[][]): string {
  let output = toCsvRow(columns);
  for (const row of rows) {
    output += toCsvRow(row);
  }
  return output;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    escapeCsv,
    toCsvRow,
    serializeToCsv
  };
}
