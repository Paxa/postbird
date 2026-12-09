import { SQL } from "bun";
import { EventEmitter } from "events";
import { JSON_NULL_SENTINEL, isJsonNull } from "./json_null";

export { JSON_NULL_SENTINEL, isJsonNull };

export function escapeIdentifier(str: string): string {
  return '"' + (str || "").replace(/"/g, '""') + '"';
}

export function escapeLiteral(str: string): string {
  return "'" + (str || "").replace(/'/g, "''") + "'";
}

const typeParsers = new Map<number, (val: any) => any>();

export const types = {
  setTypeParser: (oid: number, fn: (val: any) => any) => {
    typeParsers.set(oid, fn);
  },
  getTypeParser: (oid: number) => {
    return typeParsers.get(oid) || ((v: any) => v);
  },
  builtins: {
    INT8: 20,
    INT2: 21,
    INT4: 23,
    TEXT: 25,
    OID: 26,
    JSON: 114,
    XML: 142,
    POINT: 600,
    FLOAT4: 700,
    FLOAT8: 701,
    BOOL: 16,
    DATE: 1082,
    TIME: 1083,
    TIMESTAMP: 1114,
    TIMESTAMPTZ: 1184,
    INTERVAL: 1186,
    NUMERIC: 1700,
    JSONB: 3802,
  },
};

function isTemplate1Url(urlStr: string): boolean {
  try {
    const parsed = new URL(urlStr);
    return decodeURIComponent(parsed.pathname.replace(/^\//, "")) === "template1";
  } catch {
    return /\/template1(?:$|\?)/.test(urlStr);
  }
}

function normalizeConfig(config: any): any {
  if (typeof config === "string") {
    let url = config;
    if ((config.includes("read_only=true") || config.includes("readonly=true")) && !config.includes("default_transaction_read_only")) {
      url += (url.includes("?") ? "&" : "?") + "options=-c%20default_transaction_read_only%3Don";
    }
    return { url, max: isTemplate1Url(url) ? 1 : 3 };
  }
  if (!config) {
    return { host: "localhost", port: 5432, database: "postgres", max: 3 };
  }

  const database = config.database || "postgres";
  const opts: any = {
    database,
    username: config.user || config.username || "postgres",
    password: config.password !== undefined ? config.password : "",
    prepare: false,
  };

  if (config.host && config.host.startsWith("/")) {
    opts.path = config.host;
    if (config.port && String(config.port) !== "5432") {
      opts.path = `${config.host}/.s.PGSQL.${config.port}`;
    }
  } else {
    opts.hostname = config.host || "localhost";
    opts.port = Number(config.port) || 5432;
  }

  if (config.ssl !== undefined) {
    opts.ssl = config.ssl;
  }
  if (database === "template1") {
    opts.max = 1;
  } else if (config.max !== undefined) {
    opts.max = Number(config.max);
  } else {
    opts.max = 3;
  }
  if (config.idleTimeoutMillis) {
    opts.idleTimeout = Math.ceil(config.idleTimeoutMillis / 1000);
  }

  if (config.read_only || config.readOnly) {
    const user = encodeURIComponent(config.user || config.username || "postgres");
    const pass = config.password !== undefined && config.password !== "" ? `:${encodeURIComponent(config.password)}` : "";
    const host = config.host || "localhost";
    const port = Number(config.port) || 5432;
    const db = encodeURIComponent(config.database || "postgres");
    let url = `postgres://${user}${pass}@${host}:${port}/${db}?options=-c%20default_transaction_read_only%3Don`;
    if (config.ssl) {
      url += "&ssl=true";
    }
    opts.url = url;
  }

  return opts;
}

function parsePgJsonText(str: string): any {
  const trimmed = str.trim();
  if (trimmed === "null") {
    return JSON_NULL_SENTINEL;
  }
  try {
    return JSON.parse(trimmed);
  } catch {
    return str;
  }
}

export function parsePgArray(str: string, elemParser?: (val: string) => any): any[] {
  if (!str) return [];
  // Strip optional PostgreSQL dimension prefix like [1:2]={...}
  let idx = str.indexOf("{");
  if (idx === -1) return [];

  const parseLevel = (): any[] => {
    const out: any[] = [];
    idx++; // skip '{'
    while (idx < str.length) {
      const ch = str[idx];
      if (ch === "}") {
        idx++;
        return out;
      }
      if (ch === ",") {
        idx++;
        continue;
      }
      if (ch === "{") {
        out.push(parseLevel());
        continue;
      }
      if (ch === '"') {
        idx++; // skip opening '"'
        let val = "";
        while (idx < str.length) {
          const c = str[idx];
          if (c === "\\" && idx + 1 < str.length) {
            val += str[idx + 1];
            idx += 2;
          } else if (c === '"') {
            idx++; // skip closing '"'
            break;
          } else {
            val += c;
            idx++;
          }
        }
        out.push(elemParser ? elemParser(val) : val);
      } else {
        let start = idx;
        while (idx < str.length && str[idx] !== "," && str[idx] !== "}") {
          idx++;
        }
        const token = str.slice(start, idx);
        if (token === "NULL") {
          out.push(null);
        } else {
          out.push(elemParser ? elemParser(token) : token);
        }
      }
    }
    return out;
  };

  return parseLevel();
}

const ARRAY_OID_ELEMENT_MAP: Record<number, number> = {
  199: 114,   // json[] -> json
  1000: 16,   // bool[] -> bool
  1003: 19,   // name[] -> name
  1005: 21,   // int2[] -> int2
  1007: 23,   // int4[] -> int4
  1009: 25,   // text[] -> text
  1014: 1042, // bpchar[] -> bpchar
  1015: 1043, // varchar[] -> varchar
  1016: 20,   // int8[] -> int8
  1021: 700,  // float4[] -> float4
  1022: 701,  // float8[] -> float8
  1028: 26,   // oid[] -> oid
  1115: 1114, // timestamp[] -> timestamp
  1182: 1082, // date[] -> date
  1185: 1184, // timestamptz[] -> timestamptz
  1231: 1700, // numeric[] -> numeric
  2951: 2950, // uuid[] -> uuid
  3807: 3802, // jsonb[] -> jsonb
};

function decodePgTextScalar(str: string, oid: number): any {
  if (typeParsers.has(oid)) {
    return typeParsers.get(oid)!(str);
  }
  switch (oid) {
    case 16: // bool
      return str === "t" || str === "true";
    case 21: // int2
    case 23: // int4
    case 26: // oid
      return parseInt(str, 10);
    case 700: // float4
    case 701: // float8
      return parseFloat(str);
    case 17: // bytea
      if (str.startsWith("\\x")) {
        return Buffer.from(str.slice(2), "hex");
      }
      return Buffer.from(str, "utf8");
    case 1082: // date
    case 1114: // timestamp
    case 1184: // timestamptz
      return new Date(str);
    case 114:  // json
    case 3802: // jsonb
      return parsePgJsonText(str);
    default:
      return str;
  }
}

export function decodeRawPgValue(rawVal: Uint8Array | Buffer | string | null | undefined, oid: number): any {
  if (rawVal === null || rawVal === undefined) {
    return null;
  }
  const str = typeof rawVal === "string" ? rawVal : Buffer.from(rawVal).toString("utf8");
  const elemOid = ARRAY_OID_ELEMENT_MAP[oid];
  if (elemOid !== undefined) {
    return parsePgArray(str, (elem) => decodePgTextScalar(elem, elemOid));
  }
  return decodePgTextScalar(str, oid);
}

function formatResult(raw: any, rowMode?: string, isRaw = false): any {
  let target = raw;
  if (!raw?.columns && Array.isArray(raw) && raw.length > 0 && raw[0]?.columns !== undefined) {
    // Multi-statement query: pick the last statement result
    target = raw[raw.length - 1];
  }

  let columns: any[] = target?.columns;
  if (!columns || columns.length === 0) {
    if (Array.isArray(target) && target.length > 0 && target[0] && typeof target[0] === "object" && !Array.isArray(target[0])) {
      columns = Object.keys(target[0]).map((name, idx) => ({
        name,
        table: 0,
        number: idx,
        type: 0,
      }));
    } else {
      columns = [];
    }
  }

  const fields = columns.map((col: any) => ({
    name: col.name,
    tableID: col.table || 0,
    columnID: col.number || 0,
    dataTypeID: col.type || 0,
    dataTypeSize: -1,
    dataTypeModifier: -1,
    format: "text",
  }));

  const rows: any[] = [];
  if (Array.isArray(target)) {
    for (let r = 0; r < target.length; r++) {
      const row = target[r];
      if (isRaw && Array.isArray(row)) {
        if (rowMode === "array") {
          const rowArr: any[] = [];
          for (let c = 0; c < columns.length; c++) {
            rowArr.push(decodeRawPgValue(row[c], columns[c].type));
          }
          rows.push(rowArr);
        } else {
          const rowObj: Record<string, any> = {};
          for (let c = 0; c < columns.length; c++) {
            rowObj[columns[c].name] = decodeRawPgValue(row[c], columns[c].type);
          }
          rows.push(rowObj);
        }
      } else if (rowMode === "array") {
        if (Array.isArray(row)) {
          const rowArr = [...row];
          for (let c = 0; c < columns.length; c++) {
            const colType = columns[c].type;
            if (typeParsers.has(colType)) {
              const parser = typeParsers.get(colType)!;
              const val = rowArr[c];
              const strVal = val instanceof Date ? val.toISOString() : (val === null ? null : String(val));
              rowArr[c] = parser(strVal);
            }
          }
          rows.push(rowArr);
        } else if (row && typeof row === "object") {
          const rowArr: any[] = [];
          for (let c = 0; c < columns.length; c++) {
            const colName = columns[c].name;
            const colType = columns[c].type;
            let val = row[colName];
            if (typeParsers.has(colType)) {
              const parser = typeParsers.get(colType)!;
              const strVal = val instanceof Date ? val.toISOString() : (val === null ? null : String(val));
              val = parser(strVal);
            }
            rowArr.push(val);
          }
          rows.push(rowArr);
        } else {
          rows.push(row);
        }
      } else if (row && typeof row === "object" && !Array.isArray(row)) {
        const rowObj = { ...row };
        for (let c = 0; c < columns.length; c++) {
          const colName = columns[c].name;
          const colType = columns[c].type;
          if (typeParsers.has(colType)) {
            const parser = typeParsers.get(colType)!;
            const val = rowObj[colName];
            const strVal = val instanceof Date ? val.toISOString() : (val === null ? null : String(val));
            rowObj[colName] = parser(strVal);
          }
        }
        rows.push(rowObj);
      } else {
        rows.push(row);
      }
    }
  }

  const count = target?.count ?? target?.affectedRows ?? rows.length;
  const command = target?.command || "SELECT";

  return {
    command,
    rowCount: count,
    rows,
    fields,
    oid: null,
  };
}

export class Client extends EventEmitter {
  public config: any;
  public connection: any;
  public activeQuery: any = null;
  public processID: number = 0;
  private _sql: any = null;

  constructor(config?: any) {
    super();
    this.config = config;
  }

  escapeIdentifier(str: string): string {
    return escapeIdentifier(str);
  }

  escapeLiteral(str: string): string {
    return escapeLiteral(str);
  }

  async connect(callback?: (err?: any) => void): Promise<this> {
    try {
      if (!this._sql) {
        this._sql = new SQL(normalizeConfig(this.config));
        const res = await this._sql.unsafe("SELECT pg_backend_pid() as pid;");
        if (res && res[0] && res[0].pid) {
          this.processID = Number(res[0].pid);
        }
      }
      if (callback) callback();
      return this;
    } catch (err) {
      if (callback) callback(err);
      throw err;
    }
  }

  async query(options: any, valuesOrCallback?: any, callback?: Function): Promise<any> {
    let cb = callback;
    let values = valuesOrCallback;
    if (typeof values === "function") {
      cb = values;
      values = [];
    }

    let sqlStr = typeof options === "string" ? options : (options && options.text ? options.text : String(options));
    const rowMode = typeof options === "object" ? options?.rowMode : undefined;
    const useRaw = Boolean(typeof options === "object" && options?.preserveJsonNull && (!values || values.length === 0));

    if (!this._sql) {
      await this.connect();
    }

    const queryPromise = (async () => {
      let q = (values && values.length > 0) ? this._sql.unsafe(sqlStr, values) : this._sql.unsafe(sqlStr);
      if (useRaw && typeof q.raw === "function") {
        q = q.raw();
      }
      this.activeQuery = q;

      let timeoutTimer: any = null;
      if (options?.query_timeout) {
        timeoutTimer = setTimeout(() => {
          if (q && typeof q.cancel === "function") q.cancel();
        }, options.query_timeout);
      }

      try {
        const rawRes = await q;
        if (timeoutTimer) clearTimeout(timeoutTimer);
        this.activeQuery = null;
        return formatResult(rawRes, rowMode, useRaw);
      } catch (err: any) {
        if (timeoutTimer) clearTimeout(timeoutTimer);
        this.activeQuery = null;
        if (err && (err.message === "Query cancelled" || err.message?.includes("canceling statement"))) {
          const cancelErr = new Error("canceling statement due to user request");
          (cancelErr as any).code = "57014";
          throw cancelErr;
        }
        throw err;
      }
    })();

    if (cb) {
      queryPromise
        .then((res) => cb!(null, res))
        .catch((err) => cb!(err));
      return queryPromise.catch(() => {});
    }

    return queryPromise;
  }

  async end(callback?: Function): Promise<void> {
    if (this._sql) {
      try {
        await this._sql.close();
      } catch (e) {}
      this._sql = null;
    }
    if (callback) callback();
  }
}

export class Pool extends EventEmitter {
  public config: any;
  public ended: boolean = false;
  public activeQuery: any = null;
  public _clients: Client[] = [];
  private _sql: any = null;
  private _initPromise: Promise<void> | null = null;

  constructor(config?: any) {
    super();
    this.config = config;
  }

  private async _ensureConnected(): Promise<void> {
    if (this._sql) return;
    if (this._initPromise) return this._initPromise;

    this._initPromise = (async () => {
      const opts = normalizeConfig(this.config);
      this._sql = new SQL(opts);
      const client = new Client(this.config);
      client.connection = this;
      try {
        const pidRes = await this._sql.unsafe("SELECT pg_backend_pid() as pid;");
        if (pidRes && pidRes[0] && pidRes[0].pid) {
          client.processID = Number(pidRes[0].pid);
        }
      } catch (e) {}
      this._clients = [client];
      this.emit("connect", client);
    })();

    return this._initPromise;
  }

  async query(options: any, valuesOrCallback?: any, callback?: Function): Promise<any> {
    let cb = callback;
    let values = valuesOrCallback;
    if (typeof values === "function") {
      cb = values;
      values = [];
    }

    let sqlStr = typeof options === "string" ? options : (options && options.text ? options.text : String(options));
    const rowMode = typeof options === "object" ? options?.rowMode : undefined;
    const useRaw = Boolean(typeof options === "object" && options?.preserveJsonNull && (!values || values.length === 0));

    await this._ensureConnected();

    const queryPromise = (async () => {
      let q = (values && values.length > 0) ? this._sql.unsafe(sqlStr, values) : this._sql.unsafe(sqlStr);
      if (useRaw && typeof q.raw === "function") {
        q = q.raw();
      }
      this.activeQuery = q;
      if (this._clients[0]) {
        this._clients[0].activeQuery = q;
      }

      let timeoutTimer: any = null;
      if (options?.query_timeout) {
        timeoutTimer = setTimeout(() => {
          if (q && typeof q.cancel === "function") q.cancel();
        }, options.query_timeout);
      }

      try {
        const rawRes = await q;
        if (timeoutTimer) clearTimeout(timeoutTimer);
        this.activeQuery = null;
        if (this._clients[0]) this._clients[0].activeQuery = null;
        return formatResult(rawRes, rowMode, useRaw);
      } catch (err: any) {
        if (timeoutTimer) clearTimeout(timeoutTimer);
        this.activeQuery = null;
        if (this._clients[0]) this._clients[0].activeQuery = null;
        if (err && (err.message === "Query cancelled" || err.message?.includes("canceling statement"))) {
          const cancelErr = new Error("canceling statement due to user request");
          (cancelErr as any).code = "57014";
          throw cancelErr;
        }
        throw err;
      }
    })();

    if (cb) {
      queryPromise
        .then((res) => cb!(null, res))
        .catch((err) => cb!(err));
      return queryPromise.catch(() => {});
    }

    return queryPromise;
  }

  async connect(callback?: Function): Promise<Client> {
    await this._ensureConnected();
    const client = this._clients[0] || new Client(this.config);
    const release = () => {};
    if (callback) callback(null, client, release);
    return client;
  }

  async end(callback?: Function): Promise<void> {
    this.ended = true;
    if (this._sql) {
      try {
        await this._sql.close();
      } catch (e) {}
      this._sql = null;
    }
    this._clients = [];
    if (callback) callback();
  }
}

export default {
  Client,
  Pool,
  types,
  escapeIdentifier,
  escapeLiteral,
};
