require('./test_helper');
require('../lib/widgets/sparkline');

describe("Model.Monitor", () => {
  before(async () => {
    await testConnection();
  });

  afterEach(async () => {
    await cleanupSchema();
  });

  it("fetchRealtimeStats returns connection, db stats, and active queries", async () => {
    const conn = getConnection();
    const monitor = new Model.Monitor(conn);
    const stats = await monitor.fetchRealtimeStats();

    assert.ok(stats);
    assert.ok(stats.connections);
    assert.equal(typeof stats.connections.total, "number");
    assert.equal(typeof stats.connections.max, "number");
    assert.ok(stats.connections.max > 0);

    assert.ok(stats.database);
    assert.equal(typeof stats.database.cacheHitRatio, "number");
    assert.ok(stats.database.cacheHitRatio >= 0 && stats.database.cacheHitRatio <= 100);
    assert.ok(Array.isArray(stats.activeQueries));
    assert.equal(typeof stats.summedQueryTimeMs, "number");

    // Server Uptime
    assert.ok(stats.uptime);
    assert.equal(typeof stats.uptime.uptimeSeconds, "number");
    assert.ok(stats.uptime.uptimeSeconds >= 0);
    assert.equal(typeof stats.uptime.formatted, "string");

    // Invalid indexes fast check
    assert.ok(Array.isArray(stats.invalidIndexes));
  });

  it("fetchActiveQueries returns active sessions with client metadata", async () => {
    const conn = getConnection();
    const monitor = new Model.Monitor(conn);
    const queries = await monitor.fetchActiveQueries();

    assert.ok(Array.isArray(queries));
    if (queries.length > 0) {
      assert.ok(Array.isArray(queries[0].blocking_pids));
      assert.equal(typeof queries[0].is_blocked, "boolean");
      assert.equal(typeof queries[0].blocking_count, "number");
    }
  });

  it("fetchIndexHealth returns unused, duplicate, and invalid index analysis", async () => {
    const conn = getConnection();
    const monitor = new Model.Monitor(conn);
    const health = await monitor.fetchIndexHealth();

    assert.ok(health);
    assert.ok(Array.isArray(health.unused));
    assert.ok(Array.isArray(health.duplicates));
    assert.ok(Array.isArray(health.invalid));
    assert.equal(typeof health.totalUnusedBytes, "number");
    assert.equal(typeof health.totalUnusedSizePretty, "string");
  });

  it("Monitor.formatUptime formats seconds into human-readable duration strings", () => {
    assert.equal(Model.Monitor.formatUptime(0), "0s");
    assert.equal(Model.Monitor.formatUptime(45), "45s");
    assert.equal(Model.Monitor.formatUptime(120), "2m");
    assert.equal(Model.Monitor.formatUptime(3665), "1h 1m");
    assert.equal(Model.Monitor.formatUptime(86400 * 2 + 3600 * 5), "2d 5h");
  });

  it("fetchStorageStats returns db size, buffers config, and index summary", async () => {
    const conn = getConnection();
    const monitor = new Model.Monitor(conn);
    const stats = await monitor.fetchStorageStats();

    assert.ok(stats);
    assert.ok(stats.dbSizeBytes > 0);
    assert.equal(typeof stats.dbSizePretty, "string");
    assert.equal(typeof stats.totalIndexesBytes, "number");
    assert.equal(typeof stats.activeIndexesBytes, "number");
    assert.equal(typeof stats.unusedIndexesBytes, "number");
    assert.equal(typeof stats.sharedBuffersBytes, "number");
    assert.ok(typeof stats.bufferFitPercent, "number");
    assert.ok(Array.isArray(stats.topTables));

    // Verify top tables scan stats and unused index detection
    await conn.query("CREATE TABLE IF NOT EXISTS test_tbl_scans (id serial PRIMARY KEY, data text, unused_field text);");
    await conn.query("CREATE INDEX IF NOT EXISTS idx_tbl_scans_unused ON test_tbl_scans(unused_field);");
    await conn.query("INSERT INTO test_tbl_scans (data, unused_field) VALUES ('val1', 'u1');");

    const statsWithTable = await monitor.fetchStorageStats();
    assert.ok(statsWithTable.topTables.length > 0);
    const sample = statsWithTable.topTables.find((t: any) => t.table_name.includes("test_tbl_scans"));
    if (sample) {
      assert.ok(typeof sample.seq_scans !== "undefined");
      assert.ok(typeof sample.idx_scans !== "undefined");
      assert.ok(typeof sample.index_usage_pct !== "undefined");
      assert.ok(sample.total_indexes_count >= 2);
      assert.ok(sample.unused_indexes_count >= 1);
      assert.ok(sample.unused_index_names.includes("idx_tbl_scans_unused"));
    }
  });

  it("fetchVacuumStats returns table bloat statistics and active vacuum array", async () => {
    const conn = getConnection();
    const monitor = new Model.Monitor(conn);

    // Create a temporary table and generate dead tuples
    await conn.query("CREATE TABLE bloat_sample_test (id serial, payload text);");
    await conn.query("INSERT INTO bloat_sample_test (payload) SELECT 'sample_' || generate_series(1, 100);");
    await conn.query("DELETE FROM bloat_sample_test WHERE id > 20;");

    const stats = await monitor.fetchVacuumStats();

    assert.ok(stats);
    assert.ok(Array.isArray(stats.inProgress));
    assert.ok(Array.isArray(stats.tables));
    assert.equal(typeof stats.highBloatCount, "number");

    await conn.query("DROP TABLE IF EXISTS bloat_sample_test;");
  });

  it("fetchReplicationStats returns role, slots, and replication array", async () => {
    const conn = getConnection();
    const monitor = new Model.Monitor(conn);
    const stats = await monitor.fetchReplicationStats();

    assert.ok(stats);
    assert.equal(typeof stats.isReplica, "boolean");
    assert.equal(typeof stats.isConfigured, "boolean");
    assert.ok(Array.isArray(stats.standbys));
    assert.ok(Array.isArray(stats.replicationSlots));
    assert.equal(typeof stats.inactiveSlotsCount, "number");
  });

  it("fetchSlowQueries detects pg_stat_statements extension gracefully", async () => {
    const conn = getConnection();
    const monitor = new Model.Monitor(conn);
    const stats = await monitor.fetchSlowQueries();

    assert.ok(stats);
    assert.equal(typeof stats.hasExtension, "boolean");
    assert.ok(Array.isArray(stats.queries));
  });

  it("cancelQuery cancels a running backend query by PID", async () => {
    const conn = getConnection();
    const monitor = new Model.Monitor(conn);

    const conn2 = new Connection();
    await conn2.connectToServer({
      user: process.env.PG_USER || process.env.USER || process.env.USERNAME,
      password: process.env.PG_PASSWORD || '',
      port: process.env.PG_PORT,
      database: 'postbird_test'
    });

    const client = (conn2.connection as any)._clients[0];
    const pid = client ? client.processID : null;
    assert.ok(pid, "Should obtain backend processID");

    const sleepPromise = conn2.query("SELECT pg_sleep(10);").catch((err) => {
      return "canceled";
    });

    await new Promise((r) => setTimeout(r, 60));

    const cancelRes = await monitor.cancelQuery(pid);
    assert.equal(cancelRes, true, "cancelQuery should return true for active sleeping backend");

    await sleepPromise;
    await conn2.close();
  });

  it("cancelQuery and terminateQuery return false for non-existent PIDs", async () => {
    const conn = getConnection();
    const monitor = new Model.Monitor(conn);

    const cancelRes = await monitor.cancelQuery(999999);
    assert.equal(cancelRes, false, "cancelQuery on invalid PID should return false");

    const termRes = await monitor.terminateQuery(999999);
    assert.equal(termRes, false, "terminateQuery on invalid PID should return false");
  });

  it("Sparkline renders valid SVG markup with smooth paths and markers", () => {
    const svg = (global as any).Sparkline.renderSvg([10, 20, 15, 40, 25, 30], {
      width: 400,
      height: 60,
      strokeColor: '#007aff',
      unit: ' qps'
    });

    assert.contain(svg, "<svg");
    assert.contain(svg, "</svg>");
    assert.contain(svg, 'class="macos-sparkline-svg"');
    assert.contain(svg, 'linearGradient');
    assert.contain(svg, 'Peak: 40 qps');
  });

  it("Sparkline gracefully handles empty data arrays", () => {
    const svg = (global as any).Sparkline.renderSvg([], {
      strokeColor: '#ff9500'
    });

    assert.contain(svg, "<svg");
    assert.contain(svg, "</svg>");
    assert.contain(svg, 'Peak: 1');
  });

  it("Model.Monitor.cancelQuery and terminateQuery handle non-existent PID gracefully", async () => {
    const conn = getConnection();
    const monitor = new Model.Monitor(conn);
    // Non-existent PID should return false/null without error
    const cancelResult = await monitor.cancelQuery(99999999);
    assert.equal(cancelResult, false, "Cancelling non-existent PID should return false");

    const termResult = await monitor.terminateQuery(99999999);
    assert.equal(termResult, false, "Terminating non-existent PID should return false");
  });

  it("Model.Monitor.formatDurationMs properly formats small and large durations into readable units", () => {
    assert.equal(Model.Monitor.formatDurationMs(0.85), "0.9 ms");
    assert.equal(Model.Monitor.formatDurationMs(12.4), "12 ms");
    assert.equal(Model.Monitor.formatDurationMs(850), "850 ms");
    assert.equal(Model.Monitor.formatDurationMs(4500), "4.5 s");
    assert.equal(Model.Monitor.formatDurationMs(1315980.49), "21.9 min");
    assert.equal(Model.Monitor.formatDurationMs(7200000), "2.0 hrs");
    assert.equal(Model.Monitor.formatDurationMs(172800000), "2.0 days");
    assert.equal(Model.Monitor.formatDurationMs(-50), "0 ms");
    assert.equal(Model.Monitor.formatDurationMs(null), "-");
    assert.equal(Model.Monitor.formatDurationMs(undefined), "-");
    assert.equal(Model.Monitor.formatDurationMs("invalid"), "-");
  });

  it("Model.Monitor.extractTargetTable extracts target table names from various SQL commands", () => {
    assert.equal(Model.Monitor.extractTargetTable("SELECT * FROM users WHERE id = $1"), "users");
    assert.equal(Model.Monitor.extractTargetTable("SELECT * FROM \"public\".\"orders\" WHERE id = $1"), "public.orders");
    assert.equal(Model.Monitor.extractTargetTable("UPDATE accounts SET balance = $1 WHERE id = $2"), "accounts");
    assert.equal(Model.Monitor.extractTargetTable("UPDATE ONLY legacy_records SET x = 1"), "legacy_records");
    assert.equal(Model.Monitor.extractTargetTable("INSERT INTO payments (amount) VALUES ($1)"), "payments");
    assert.equal(Model.Monitor.extractTargetTable("DELETE FROM ONLY sessions WHERE id = $1"), "sessions");
    assert.equal(Model.Monitor.extractTargetTable("TRUNCATE logs;"), "logs");
    assert.equal(Model.Monitor.extractTargetTable("LOCK TABLE locks IN EXCLUSIVE MODE;"), "locks");
    assert.equal(Model.Monitor.extractTargetTable("-- SQL Comment\nSELECT * FROM customers"), "customers");
    assert.equal(Model.Monitor.extractTargetTable("/* Block Comment */ SELECT * FROM audits"), "audits");
    assert.equal(Model.Monitor.extractTargetTable("SELECT 1"), "-");
    assert.equal(Model.Monitor.extractTargetTable("SELECT * FROM (SELECT 1) sub"), "-");
    assert.equal(Model.Monitor.extractTargetTable(null as any), "-");
  });

  it("ViewHelpers.escapeHTML properly escapes HTML characters and handles falsy values", () => {
    const ViewHelpers = (global as any).ViewHelpers;
    assert(ViewHelpers && typeof ViewHelpers.escapeHTML === "function", "ViewHelpers.escapeHTML must exist");
    assert.equal(ViewHelpers.escapeHTML("<script>alert('xss')</script>"), "&lt;script&gt;alert(&#039;xss&#039;)&lt;/script&gt;");
    assert.equal(ViewHelpers.escapeHTML("SELECT * FROM foo WHERE a = '1' AND b = \"2\" & c < 5;"), "SELECT * FROM foo WHERE a = &#039;1&#039; AND b = &quot;2&quot; &amp; c &lt; 5;");
    assert.equal(ViewHelpers.escapeHTML(null), "");
    assert.equal(ViewHelpers.escapeHTML(undefined), "");
  });

  it("formatDurationMs properly formats small and large durations into readable units", () => {
    const ViewHelpers = (global as any).ViewHelpers;
    assert.equal(ViewHelpers.formatDurationMs(0.85), "0.9 ms");
    assert.equal(ViewHelpers.formatDurationMs(12.4), "12 ms");
    assert.equal(ViewHelpers.formatDurationMs(850), "850 ms");
    assert.equal(ViewHelpers.formatDurationMs(4500), "4.5 s");
    assert.equal(ViewHelpers.formatDurationMs(1315980.49), "21.9 min");
    assert.equal(ViewHelpers.formatDurationMs(7200000), "2.0 hrs");
    assert.equal(ViewHelpers.formatDurationMs(null), "-");
  });

  it("extractTargetTable extracts target table names from various SQL commands", () => {
    const ViewHelpers = (global as any).ViewHelpers;
    assert.equal(ViewHelpers.extractTargetTable("SELECT * FROM users WHERE id = $1"), "users");
    assert.equal(ViewHelpers.extractTargetTable("SELECT * FROM \"public\".\"orders\" WHERE id = $1"), "public.orders");
    assert.equal(ViewHelpers.extractTargetTable("UPDATE accounts SET balance = $1 WHERE id = $2"), "accounts");
    assert.equal(ViewHelpers.extractTargetTable("INSERT INTO payments (amount) VALUES ($1)"), "payments");
    assert.equal(ViewHelpers.extractTargetTable("DELETE FROM ONLY sessions WHERE id = $1"), "sessions");
    assert.equal(ViewHelpers.extractTargetTable("SELECT 1"), "-");
    assert.equal(ViewHelpers.extractTargetTable("SELECT * FROM (SELECT 1) sub"), "-");
  });
});

describe("PostgreSQL 19 REPACK support", () => {
  it("Connection.supportRepack returns true only for PostgreSQL 19+ non-CockroachDB servers", () => {
    const Connection = (global as any).Connection;
    const check = (ver: string | undefined, isCockroach = false) =>
      Connection.prototype.supportRepack.call({ _serverVersion: ver, isCockroach });

    assert.equal(check("19.0.0"), true);
    assert.equal(check("19.2.0"), true);
    assert.equal(check("20.0.0"), true);
    assert.equal(check("18.2.0"), false);
    assert.equal(check("16.12.0"), false);
    assert.equal(check("19.0.0", true), false);
    assert.equal(check(undefined), false);
  });

  it("Model.Table.repack builds REPACK (CONCURRENTLY) and non-concurrent REPACK SQL", async () => {
    const Table = (global as any).Model.Table;
    const queries: string[] = [];
    const mockConn = {
      q: async (sql: string) => {
        queries.push(sql);
        return { rows: [], time: 12 };
      }
    };

    const tbl = new Table("public", "orders");
    tbl.connectionObj = mockConn;

    await tbl.repack();
    await tbl.repack(false);

    const quotedTbl = new Table('my"schema', 'my"table');
    quotedTbl.connectionObj = mockConn;
    await quotedTbl.repack();

    assert.equal(queries[0], 'REPACK (CONCURRENTLY) "public"."orders";');
    assert.equal(queries[1], 'REPACK "public"."orders";');
    assert.equal(queries[2], 'REPACK (CONCURRENTLY) "my""schema"."my""table";');
  });

  it("Monitor.fetchVacuumStats returns pg_stat_progress_repack entries on PG 19+ and skips it on PG <= 18", async () => {
    const Monitor = (global as any).Model.Monitor;

    // 1. Simulated PostgreSQL 19+ server with active REPACK
    const pg19Monitor = new Monitor({
      supportRepack: () => true,
      q: async (sql: string) => {
        if (sql.includes("pg_stat_progress_vacuum")) {
          return { rows: [] };
        }
        if (sql.includes("pg_stat_progress_repack")) {
          return {
            rows: [{
              pid: 4242,
              table_name: "orders",
              command: "REPACK",
              phase: "scanning heap",
              heap_blks_total: 1000,
              heap_blks_scanned: 500,
              percent_complete: "50.0"
            }]
          };
        }
        return {
          rows: [{
            schemaname: "public",
            relname: "orders",
            table_name: "public.orders",
            live_rows: 10000,
            dead_rows: 3000,
            dead_pct: "23.1",
            autovacuum_count: 2
          }]
        };
      }
    });

    const stats19 = await pg19Monitor.fetchVacuumStats();
    assert.equal(stats19.repackInProgress.length, 1);
    assert.equal(stats19.repackInProgress[0].command, "REPACK");
    assert.equal(stats19.repackInProgress[0].table_name, "orders");
    assert.equal(stats19.tables[0].schemaname, "public");
    assert.equal(stats19.tables[0].relname, "orders");
    assert.equal(stats19.highBloatCount, 1);

    // 2. Simulated PG <= 18 server skips pg_stat_progress_repack entirely without erroring
    let queriedRepackOnPg18 = false;
    const pg18Monitor = new Monitor({
      supportRepack: () => false,
      q: async (sql: string) => {
        if (sql.includes("pg_stat_progress_repack")) {
          queriedRepackOnPg18 = true;
          throw new Error('relation "pg_stat_progress_repack" does not exist');
        }
        return { rows: [] };
      }
    });

    const stats18 = await pg18Monitor.fetchVacuumStats();
    assert.equal(queriedRepackOnPg18, false);
    assert.deepEqual(stats18.repackInProgress, []);
    assert.deepEqual(stats18.inProgress, []);
    assert.deepEqual(stats18.tables, []);
  });
});
