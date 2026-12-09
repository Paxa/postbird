import { Pool } from "../../lib/sql_client";
import type { PingResponse, QueryErrorPayload, QueryResponse } from "./types";

const pools = new Map<string, Pool>();

function redactPoolKey(key: string): string {
  return key.replace(/:\/\/([^:@/]+):([^@/]+)@/g, "://$1:***@");
}

export function getPoolKey(config: any): string {
  if (typeof config === "string") {
    return config;
  }
  if (config && typeof config === "object") {
    const user = config.user || config.username || "postgres";
    const host = config.host || "localhost";
    const port = Number(config.port) || 5432;
    const database = config.database || "postgres";
    const ssl = JSON.stringify(config.ssl || false);
    const readOnly = Boolean(config.read_only || config.readOnly);
    return `${user}@${host}:${port}/${database}?ssl=${ssl}&read_only=${readOnly}`;
  }
  return "default";
}

export function getActivePoolKeys(): string[] {
  return Array.from(pools.keys());
}

export function getPool(config: any): Pool {
  const key = getPoolKey(config);
  let poolConfig = config;

  if (typeof config === "string") {
    poolConfig = config;
  } else if (config && typeof config === "object") {
    const database = config.database || "postgres";
    poolConfig = {
      host: config.host || "localhost",
      port: Number(config.port) || 5432,
      user: config.user || config.username || "postgres",
      password: config.password !== undefined ? config.password : "",
      database,
      ssl: config.ssl || false,
      idleTimeoutMillis: 600000,
      max: database === "template1" ? 1 : (config.max || 3),
      read_only: Boolean(config.read_only || config.readOnly),
    };
  } else {
    poolConfig = { host: "localhost", port: 5432, database: "postgres", max: 3 };
  }

  if (!pools.has(key)) {
    console.log(`[Bun] Creating native SQL pool for: ${redactPoolKey(key)}`);
    const pool = new Pool(poolConfig);
    pool.on("error", (err: any) => {
      console.error("[Bun PG Pool Error]", err);
    });
    pools.set(key, pool);
  }

  return pools.get(key)!;
}

export async function executeQuery(sql: string, config?: any, queryOptions?: any): Promise<QueryResponse> {
  const pool = getPool(config);
  const start = performance.now();
  try {
    const hasOpts = Boolean(queryOptions && (queryOptions.rowMode === "array" || queryOptions.preserveJsonNull));
    const queryArg = hasOpts
      ? {
          text: sql,
          ...(queryOptions.rowMode === "array" ? { rowMode: "array" } : {}),
          ...(queryOptions.preserveJsonNull ? { preserveJsonNull: true } : {}),
        }
      : sql;
    const values = Array.isArray(queryOptions?.values) ? queryOptions.values : [];
    const res = values.length > 0 ? await pool.query(queryArg, values) : await pool.query(queryArg);
    const time = Math.round((performance.now() - start) * 10) / 10;
    return {
      command: res.command || "SELECT",
      rowCount: res.rowCount ?? (res.rows ? res.rows.length : 0),
      rows: res.rows || [],
      fields: (res.fields || []).map((f: any) => ({
        name: f.name,
        tableID: f.tableID,
        columnID: f.columnID,
        dataTypeID: f.dataTypeID,
        dataTypeSize: f.dataTypeSize,
        dataTypeModifier: f.dataTypeModifier,
        format: f.format,
      })),
      time,
    };
  } catch (err: any) {
    console.error(`[Bun SQL Error]: ${sql}\n`, err?.message || String(err));
    const errorPayload: QueryErrorPayload = {
      message: err?.message || String(err),
    };
    for (const prop of ["name", "code", "errno", "severity", "detail", "hint", "position", "schema", "table", "column", "constraint"] as const) {
      if (err && err[prop] !== undefined && err[prop] !== null) {
        errorPayload[prop] = String(err[prop]);
      }
    }
    return {
      command: "",
      rowCount: 0,
      rows: [],
      fields: [],
      error: errorPayload,
    };
  }
}

export async function pingPool(config?: any, timeoutMs: number = 3000): Promise<PingResponse> {
  const effectiveTimeout = Math.max(200, Math.min(Number(timeoutMs) || 3000, 30000));
  const pool = getPool(config);
  const start = performance.now();
  let timer: ReturnType<typeof setTimeout> | null = null;

  try {
    const queryPromise = pool.query("SELECT 1");
    // Suppress unhandled rejection if timeout wins the race
    queryPromise.catch(() => {});

    const timeoutPromise = new Promise<never>((_, reject) => {
      timer = setTimeout(() => {
        const err: any = new Error(`Connection ping timed out after ${effectiveTimeout}ms`);
        err.code = "ETIMEDOUT";
        reject(err);
      }, effectiveTimeout);
    });

    await Promise.race([queryPromise, timeoutPromise]);
    return {
      ok: true,
      latencyMs: Math.round((performance.now() - start) * 10) / 10,
    };
  } catch (err: any) {
    return {
      ok: false,
      latencyMs: Math.round((performance.now() - start) * 10) / 10,
      error: err?.message || String(err),
      ...(err?.code ? { code: String(err.code) } : {}),
    };
  } finally {
    if (timer !== null) {
      clearTimeout(timer);
    }
  }
}

export async function disconnectPool(config: any): Promise<{ success: boolean }> {
  const key = getPoolKey(config);
  if (pools.has(key)) {
    console.log(`[Bun] Disconnecting SQL pool for: ${redactPoolKey(key)}`);
    try {
      await pools.get(key)!.end();
    } catch (e) {
      console.warn(`[Pool Disconnect] Warning on ending pool ${key}:`, e);
    }
    pools.delete(key);
  }
  return { success: true };
}

export async function closeAllPools(): Promise<void> {
  for (const [key, pool] of pools.entries()) {
    try {
      console.log(`[Graceful Shutdown] Ending pool: ${redactPoolKey(key)}`);
      await pool.end();
    } catch (e) {
      console.error(`[Pool End Error] ${key}:`, e);
    }
  }
  pools.clear();
}
