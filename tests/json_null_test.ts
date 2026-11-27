import { describe, it, expect, beforeAll, afterAll } from "bun:test";
import "./test_helper";
import { Pool, JSON_NULL_SENTINEL, isJsonNull, parsePgArray, decodeRawPgValue } from "../lib/sql_client";
import { unwrapJsonNull, unwrapJsonNullDeep } from "../lib/json_null";
import { rowToJson, rowsToJson, formatCellText, rowsToMarkdown, columnToInClause } from "../lib/format_util";
import { escapeCsv } from "../lib/csv_util";

require("../app/view_cell_helpers");
const ViewCellHelpers = (global as any).ViewCellHelpers;

describe("JSON null vs SQL NULL handling (#106)", () => {
  describe("sentinel & raw PG decoder unit tests", () => {
    it("identifies JSON_NULL_SENTINEL and survives JSON-RPC round-trip", () => {
      expect(isJsonNull(JSON_NULL_SENTINEL)).toBe(true);
      expect(isJsonNull(JSON.parse(JSON.stringify(JSON_NULL_SENTINEL)))).toBe(true);
      expect(isJsonNull(null)).toBe(false);
      expect(isJsonNull(undefined)).toBe(false);
      expect(isJsonNull({})).toBe(false);
      expect(unwrapJsonNull(JSON_NULL_SENTINEL)).toBeNull();
      expect(unwrapJsonNull({ a: 1 })).toEqual({ a: 1 });
    });

    it("parses PostgreSQL array text syntax including nested arrays, quotes, and NULLs", () => {
      expect(parsePgArray("{}")).toEqual([]);
      expect(parsePgArray('{"a,b","c\\"d",NULL,"NULL"}')).toEqual(["a,b", 'c"d', null, "NULL"]);
      expect(parsePgArray("{{1,2},{3,NULL}}", (v) => parseInt(v, 10))).toEqual([
        [1, 2],
        [3, null],
      ]);
      expect(parsePgArray("[1:2]={10,20}", (v) => parseInt(v, 10))).toEqual([10, 20]);
    });

    it("decodes raw JSON/JSONB buffers into JSON_NULL_SENTINEL vs SQL null", () => {
      expect(decodeRawPgValue(Buffer.from("null"), 3802)).toEqual(JSON_NULL_SENTINEL);
      expect(decodeRawPgValue(Buffer.from("null"), 114)).toEqual(JSON_NULL_SENTINEL);
      expect(decodeRawPgValue(null, 3802)).toBeNull();
      expect(decodeRawPgValue(null, 114)).toBeNull();
      expect(decodeRawPgValue(Buffer.from('{"a":null}'), 3802)).toEqual({ a: null });
      expect(decodeRawPgValue(Buffer.from("42"), 23)).toBe(42);
      expect(decodeRawPgValue(Buffer.from("t"), 16)).toBe(true);
      expect(decodeRawPgValue(Buffer.from("\\xdeadbeef"), 17)).toEqual(Buffer.from("deadbeef", "hex"));
    });
  });

  describe("PostgreSQL integration with preserveJsonNull", () => {
    let pool: Pool;

    beforeAll(() => {
      const user = process.env.PG_USER || process.env.USER || "postgres";
      const password = process.env.PG_PASSWORD || "";
      const port = Number(process.env.PG_PORT) || 5432;
      pool = new Pool({ host: "localhost", port, user, password, database: "postbird_test" });
    });

    afterAll(async () => {
      if (pool) await pool.end();
    });

    it("distinguishes explicit JSON null from missing key / SQL NULL in array rowMode (Query tab)", async () => {
      const res = await pool.query({
        text: `SELECT
          '{"a": null}'::jsonb -> 'a' AS jsonb_null,
          '{"a": null}'::jsonb -> 'missing' AS jsonb_missing,
          'null'::json AS json_null,
          NULL::json AS json_sql_null,
          '{"x": 1}'::jsonb AS jsonb_obj`,
        rowMode: "array",
        preserveJsonNull: true,
      });

      expect(res.rows.length).toBe(1);
      const [jsonbNull, jsonbMissing, jsonNull, jsonSqlNull, jsonbObj] = res.rows[0];
      expect(isJsonNull(jsonbNull)).toBe(true);
      expect(jsonbMissing).toBeNull();
      expect(isJsonNull(jsonNull)).toBe(true);
      expect(jsonSqlNull).toBeNull();
      expect(jsonbObj).toEqual({ x: 1 });
    });

    it("distinguishes JSON null from SQL NULL in object mode (Content tab) and preserves other PG types", async () => {
      const res = await pool.query({
        text: `SELECT
          '{"a": null}'::jsonb -> 'a' AS jsonb_null,
          '{"a": null}'::jsonb -> 'missing' AS jsonb_missing,
          ARRAY['{"x":1}'::jsonb, 'null'::jsonb, NULL]::jsonb[] AS jarr,
          true AS b,
          42::int4 AS i4,
          9007199254740993::int8 AS i8,
          3.14::float8 AS f8,
          12.34::numeric AS num,
          '\\xdeadbeef'::bytea AS by,
          ARRAY['a,b', 'c"d', NULL, 'NULL']::text[] AS tarr,
          ARRAY[[1, 2], [3, NULL]]::int4[] AS iarr`,
        preserveJsonNull: true,
      });

      expect(res.rows.length).toBe(1);
      const row = res.rows[0];
      expect(isJsonNull(row.jsonb_null)).toBe(true);
      expect(row.jsonb_missing).toBeNull();
      expect(row.jarr[0]).toEqual({ x: 1 });
      expect(isJsonNull(row.jarr[1])).toBe(true);
      expect(row.jarr[2]).toBeNull();
      expect(row.b).toBe(true);
      expect(row.i4).toBe(42);
      expect(row.i8).toBe("9007199254740993");
      expect(row.f8).toBe(3.14);
      expect(row.num).toBe("12.34");
      expect(row.by).toEqual(Buffer.from("deadbeef", "hex"));
      expect(row.tarr).toEqual(["a,b", 'c"d', null, "NULL"]);
      expect(row.iarr).toEqual([
        [1, 2],
        [3, null],
      ]);
    });
  });

  describe("ViewCellHelpers & export formatting", () => {
    it("renders SQL NULL as <i class=\"null\">NULL</i> and JSON null with a distinct JSON null badge/preview", () => {
      const sqlNullHtml = ViewCellHelpers.formatCellFromSelect(null, { dataTypeID: 3802, format: "text" });
      const jsonNullHtml = ViewCellHelpers.formatCellFromSelect(JSON_NULL_SENTINEL, { dataTypeID: 3802, format: "text" });

      expect(sqlNullHtml).toBe('<i class="null">NULL</i>');
      expect(jsonNullHtml).toContain("cell-json-badge");
      expect(jsonNullHtml).toContain("json-null");
      expect(jsonNullHtml).toContain(">null<");
      expect(jsonNullHtml).not.toContain('<i class="null">NULL</i>');

      expect(ViewCellHelpers.formatCell(JSON_NULL_SENTINEL, "jsonb", "jsonb")).toBe(jsonNullHtml);
      expect(ViewCellHelpers.formatCell(null, "jsonb", "jsonb")).toBe('<i class="null">NULL</i>');
    });

    it("formats JSON null cleanly for JSON, Markdown, cell text, SQL IN, and CSV exports (including jsonb[])", () => {
      const fields = [{ name: "a" }, { name: "b" }, { name: "arr" }];
      const jarr = [{ x: 1 }, JSON_NULL_SENTINEL, null];
      const row = [JSON_NULL_SENTINEL, null, jarr];

      expect(unwrapJsonNullDeep(jarr)).toEqual([{ x: 1 }, null, null]);
      expect(JSON.parse(rowToJson(fields, row, false))).toEqual({ a: null, b: null, arr: [{ x: 1 }, null, null] });
      expect(JSON.parse(rowsToJson(fields, [row], false))).toEqual([{ a: null, b: null, arr: [{ x: 1 }, null, null] }]);
      expect(formatCellText(JSON_NULL_SENTINEL)).toBe("null");
      expect(formatCellText(null)).toBe("NULL");
      expect(formatCellText(jarr)).toBe('[{"x":1},null,null]');
      expect(rowsToMarkdown(fields, [row])).toContain('| null | NULL | [{"x":1},null,null] |');
      expect(columnToInClause([JSON_NULL_SENTINEL, null, JSON_NULL_SENTINEL, "foo"])).toBe("('null', 'foo')");
      expect(escapeCsv(JSON_NULL_SENTINEL)).toBe("null");
      expect(escapeCsv(null)).toBe("");
      expect(escapeCsv(jarr)).toBe('"[{\"\"x\"\":1},null,null]"');
    });
  });
});
