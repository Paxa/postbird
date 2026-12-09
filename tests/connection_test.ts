require('./test_helper')
var moment = require('moment');

describe('Connection', () => {
  let connection;

  before(async () => {
    connection = await testConnection();
  });

  it("should exec query", async () => {
    var result = await connection.query("select now()");
    assert.equal(result.rows.length, 1);
    assert(result.rows[0].now instanceof moment);
  });

  it("should support query with % character when no params are provided (PR #151)", async () => {
    var result = await connection.q("SELECT '100% test' AS val");
    assert.equal(result.rows[0].val, '100% test');

    var interpolated = await connection.q("SELECT '%s' AS val", "interpolated 100%");
    assert.equal(interpolated.rows[0].val, 'interpolated 100%');
  });

  it("should cancel query", async () => {
    const promise = connection.query("select pg_sleep(1000)");
    setTimeout(() => connection.stopRunningQuery(), 50);
    try {
      await promise;
      assert.fail("Should have thrown cancellation error");
    } catch (error) {
      assert.equal(error.message, 'canceling statement due to user request');
    }
  });

  it("should get variable", async () => {
    var result = await connection.server.getVariable('unix_socket_permissions');
    assert.equal(result, '0777');
  });

  it("should parse connection string", () => {
    var parsed = Connection.parseConnectionString("postgres://user:pass@host/db?ssl=true");

    assert.deepEqual(parsed, {
      application_name: 'Postbird.app',
      user: 'user',
      password: 'pass',
      host: 'host',
      port: 5432,
      database: 'db',
      ssl: true
    });
  });

  it("should parse azure url with special characters in password (#157)", () => {
    var parsed = Connection.parseConnectionString("postgresql://dbuser:8wAx+xJBp}@recruit-db.azure.com:5432/database");
    assert.equal(parsed.user, "dbuser");
    assert.equal(parsed.password, "8wAx+xJBp}");
    assert.equal(parsed.host, "recruit-db.azure.com");
    assert.equal(parsed.port, 5432);
    assert.equal(parsed.database, "database");
  });

  it("should parse special characters ?, #, @ in password (#113)", () => {
    var parsed = Connection.parseConnectionString("postgresql://dbuser:pass?word#123@host:5432/db");
    assert.equal(parsed.user, "dbuser");
    assert.equal(parsed.password, "pass?word#123");
    assert.equal(parsed.host, "host");
    assert.equal(parsed.port, 5432);
    assert.equal(parsed.database, "db");

    var parsedAt = Connection.parseConnectionString("postgresql://dbuser:p@ssword@host:5432/db");
    assert.equal(parsedAt.user, "dbuser");
    assert.equal(parsedAt.password, "p@ssword");
  });

  it("should configure ssl options for sslmode=require and cloud providers (#150)", () => {
    var parsedRequire = Connection.parseConnectionString("postgresql://user:pass@host:5432/db?sslmode=require");
    assert.equal(parsedRequire.sslmode, "require");
    assert.deepEqual(parsedRequire.ssl, { rejectUnauthorized: false });

    var parsedDisable = Connection.parseConnectionString("postgresql://user:pass@host:5432/db?sslmode=disable");
    assert.equal(parsedDisable.ssl, false);

    var parsedVerifyFull = Connection.parseConnectionString("postgresql://user:pass@host:5432/db?sslmode=verify-full");
    assert.deepEqual(parsedVerifyFull.ssl, { rejectUnauthorized: true });

    var parsedRejectExplicit = Connection.parseConnectionString("postgresql://user:pass@host:5432/db?sslmode=require&rejectUnauthorized=true");
    assert.deepEqual(parsedRejectExplicit.ssl, { rejectUnauthorized: true });
  });

  it("should parse connection string with ssh_* parameters", () => {
    var parsed = Connection.parseConnectionString(
      "postgresql://dbuser:dbpass@remote-pg.internal:5432/my_database?ssh_host=bastion.example.com&ssh_port=2222&ssh_user=jumpuser&ssh_pass=secret&ssh_key=%2Fhome%2Fuser%2F.ssh%2Fid_rsa"
    );

    assert.equal(parsed.user, "dbuser");
    assert.equal(parsed.password, "dbpass");
    assert.equal(parsed.host, "remote-pg.internal");
    assert.equal(parsed.port, 5432);
    assert.equal(parsed.database, "my_database");
    assert.equal(parsed.ssh_host, "bastion.example.com");
    assert.equal(parsed.ssh_port, "2222");
    assert.equal(parsed.ssh_user, "jumpuser");
    assert.equal(parsed.ssh_pass, "secret");
    assert.equal(parsed.ssh_key, "/home/user/.ssh/id_rsa");
  });

  it("should generate and roundtrip connection string with ssh_* parameters", () => {
    var original = {
      user: "dbuser",
      password: "dbpass",
      host: "remote-pg.internal",
      port: 5432,
      database: "my_database",
      ssh_host: "bastion.example.com",
      ssh_port: "2222",
      ssh_user: "jumpuser",
      ssh_pass: "secret",
      ssh_key: "/home/user/.ssh/id_rsa"
    };

    var connStr = Connection.generateConnectionString(original);
    assert(connStr.includes("ssh_host=bastion.example.com"), "Generated string must include ssh_host");
    assert(connStr.includes("ssh_port=2222"), "Generated string must include ssh_port");
    assert(connStr.includes("ssh_user=jumpuser"), "Generated string must include ssh_user");
    assert(connStr.includes("ssh_pass=secret"), "Generated string must include ssh_pass");
    assert(connStr.includes("ssh_key=%2Fhome%2Fuser%2F.ssh%2Fid_rsa"), "Generated string must include encoded ssh_key");

    var parsed = Connection.parseConnectionString(connStr);
    assert.equal(parsed.ssh_host, original.ssh_host);
    assert.equal(parsed.ssh_port, original.ssh_port);
    assert.equal(parsed.ssh_user, original.ssh_user);
    assert.equal(parsed.ssh_pass, original.ssh_pass);
    assert.equal(parsed.ssh_key, original.ssh_key);
  });

  it("should trim surrounding whitespace from connection url", () => {
    var parsed = Connection.parseConnectionString("  postgresql://user:pass@host:5432/db \n");
    assert.equal(parsed.host, "host");
    assert.equal(parsed.database, "db");
  });

  it("should generate connection string", async () => {
    var connStr = "postgres://user:pass@host/db";
    var parsed = Connection.parseConnectionString(connStr);
    var generated = Connection.generateConnectionString(parsed);
    assert.deepEqual(generated, "postgres://user:pass@host:5432/db")
  });

  it("should generate connection string for unix socket", async () => {
    var generated = Connection.generateConnectionString({
      host: "/tmp",
      port: "5435"
    });
    assert.deepEqual(generated, "postgres://%2Ftmp/template1?socketPort=5435");

    var parsed = Connection.parseConnectionString(generated);

    assert.deepEqual(parsed, {
      application_name: 'Postbird.app',
      user: undefined,
      password: undefined,
      host: '/tmp',
      port: '5435',
      database: 'template1'
    });
  });

  it("should set deefault params", async () => {
    var parsed = Connection.parseConnectionString("postgres://");
    assert.deepEqual(parsed, {
      application_name: 'Postbird.app',
      user: undefined,
      password: undefined,
      host: undefined,
      port: 5432,
      database: undefined
    });
  });

  it("should gracefully close all connections with closeAll", async () => {
    const conn1 = new Connection();
    await conn1.connectToServer({
      user: process.env.USER || 'pavel',
      host: 'localhost',
      port: '5432',
      database: 'postbird_test'
    });

    const conn2 = new Connection();
    await conn2.connectToServer({
      user: process.env.USER || 'pavel',
      host: 'localhost',
      port: '5432',
      database: 'postbird_test'
    });

    assert(Connection.instances.includes(conn1), "conn1 should be in instances");
    assert(Connection.instances.includes(conn2), "conn2 should be in instances");

    await Connection.closeAll();

    assert.equal(Connection.instances.length, 0, "All instances should be closed and removed");
  });

  describe("connection status & staleness ping", () => {
    it("should track connectionState and lastSuccessfulQueryAt", async () => {
      const conn = new Connection();
      assert.equal(conn.connectionState, 'disconnected');
      assert.equal(conn.shouldCheckConnection(), false);

      await conn.connectToServer({
        user: process.env.PG_USER || process.env.USER || 'pavel',
        password: process.env.PG_PASSWORD || '',
        host: 'localhost',
        port: process.env.PG_PORT || '5432',
        database: 'postbird_test'
      });

      assert.equal(conn.connectionState, 'connected');
      assert(conn.lastSuccessfulQueryAt > 0, "lastSuccessfulQueryAt should be set after connect");
      assert.equal(conn.shouldCheckConnection(30000), false, "Fresh connection should not need ping");

      // Simulate staleness
      conn.lastSuccessfulQueryAt = Date.now() - 35000;
      assert.equal(conn.shouldCheckConnection(30000), true, "Stale connection should need ping");

      const checked = await conn.pingIfStale(30000, 3000);
      assert.equal(checked, true, "pingIfStale should execute ping when stale");
      assert.equal(conn.connectionState, 'connected');
      assert.equal(conn.shouldCheckConnection(30000), false, "Connection should be fresh after ping");

      // Subsequent pingIfStale while fresh should short-circuit
      const checkedAgain = await conn.pingIfStale(30000, 3000);
      assert.equal(checkedAgain, false);

      await conn.close();
      assert.equal(conn.connectionState, 'disconnected');
    });

    it("should classify Bun SQL, network, and PostgreSQL connection errors", async () => {
      const conn = new Connection();
      try {
        assert.equal(conn.isConnectionError(Object.assign(new Error("fail"), { code: "ECONNREFUSED" })), true);
        assert.equal(conn.isConnectionError(Object.assign(new Error("fail"), { code: "ECONNRESET" })), true);
        assert.equal(conn.isConnectionError(Object.assign(new Error("fail"), { code: "ETIMEDOUT" })), true);
        assert.equal(conn.isConnectionError(Object.assign(new Error("fail"), { code: "ERR_POSTGRES_CONNECTION_CLOSED" })), true);
        assert.equal(conn.isConnectionError(Object.assign(new Error("fail"), { code: "57P01" })), true);
        assert.equal(conn.isConnectionError(Object.assign(new Error("fail"), { code: "08006" })), true);
        assert.equal(conn.isConnectionError(Object.assign(new Error("terminating connection"), { code: "ERR_POSTGRES_SERVER_ERROR", errno: "57P01" })), true);
        assert.equal(conn.isConnectionError(Object.assign(new Error("connection failure"), { code: "ERR_POSTGRES_SERVER_ERROR", errno: "08006" })), true);
        assert.equal(conn.isConnectionError(Object.assign(new Error('column "countryid" does not exist'), { code: "ERR_POSTGRES_SERVER_ERROR", errno: "42703" })), false);
        assert.equal(conn.isConnectionError(new Error("Connection closed unexpectedly")), true);
        assert.equal(conn.isConnectionError(new Error("Connection ping timed out after 3000ms")), true);
        assert.equal(conn.isConnectionError(new Error("syntax error at or near \"FROM\"")), false);
        assert.equal(conn.isConnectionError(Object.assign(new Error("relation does not exist"), { code: "42P01" })), false);
      } finally {
        await conn.close();
      }
    });

    it("should mark disconnected on ping failure and recover via onConnected on subsequent success", async () => {
      const conn = new Connection();
      try {
        let restoredCalls = 0;
        conn.onConnected = () => { restoredCalls++; };

        let failNext = true;
        conn.connection = {
          query: (_sql: any, cb: any) => {
            if (failNext) {
              cb(Object.assign(new Error("Connection closed"), { code: "ECONNRESET" }));
            } else {
              cb(null, { rows: [{ '?column?': 1 }], rowCount: 1, command: 'SELECT', fields: [] });
            }
          },
          end: async () => {},
        } as any;
        conn.connectionState = 'connected';
        conn.lastSuccessfulQueryAt = Date.now() - 60000;

        try {
          await conn.pingIfStale(30000, 1000);
          assert.fail("Expected pingIfStale to reject");
        } catch (err: any) {
          assert.equal(err.code, 'ECONNRESET');
        }
        assert.equal(conn.connectionState, 'disconnected');
        assert(conn.connectionLostError, "connectionLostError should be recorded");

        // Next query succeeds -> automatically restores connected state and invokes onConnected
        failNext = false;
        const res = await conn.query("SELECT 1");
        assert.equal(res.rows.length, 1);
        assert.equal(conn.connectionState, 'connected');
        assert.equal(restoredCalls, 1);
        assert.equal(conn.connectionLostError, undefined);
      } finally {
        await conn.close();
      }
    });

    it("should deduplicate concurrent pingIfStale calls", async () => {
      const conn = new Connection();
      try {
        let queryCount = 0;
        let finishQuery: (() => void) | null = null;
        conn.connection = {
          query: (_sql: any, cb: any) => {
            queryCount++;
            finishQuery = () => cb(null, { rows: [{ '?column?': 1 }], rowCount: 1, command: 'SELECT', fields: [] });
          },
          end: async () => {},
        } as any;
        conn.connectionState = 'connected';
        conn.lastSuccessfulQueryAt = Date.now() - 60000;

        const p1 = conn.pingIfStale(30000, 2000);
        const p2 = conn.pingIfStale(30000, 2000);
        assert.equal(p1, p2, "Concurrent calls should share the same promise");
        assert.equal(queryCount, 1, "Only one ping query should be issued");
        assert.equal(conn.connectionState, 'checking');

        finishQuery!();
        const [r1, r2] = await Promise.all([p1, p2]);
        assert.equal(r1, true);
        assert.equal(r2, true);
        assert.equal(conn.connectionState, 'connected');
      } finally {
        await conn.close();
      }
    });

    it("should ignore stale ping result when connection is closed or replaced mid-ping", async () => {
      const conn = new Connection();
      try {
        let failStalePing: (() => void) | null = null;
        conn.connection = {
          query: (_sql: any, cb: any) => {
            failStalePing = () => cb(Object.assign(new Error("Connection closed"), { code: "ECONNRESET" }));
          },
          end: async () => {},
        } as any;
        conn.connectionState = 'connected';
        conn.lastSuccessfulQueryAt = Date.now() - 60000;

        const stalePing = conn.pingIfStale(30000, 2000);
        assert.equal(conn.connectionState, 'checking');

        // Simulate reconnect/replacement before stale ping settles
        conn.connectionGeneration++;
        conn.connection = { query: () => {}, end: async () => {} } as any;
        conn.markConnected();
        assert.equal(conn.connectionState, 'connected');

        // Stale ping now fails — must NOT clobber the new connected state
        failStalePing!();
        const result = await stalePing;
        assert.equal(result, false);
        assert.equal(conn.connectionState, 'connected');
        assert.equal(conn.connectionLostError, undefined);
      } finally {
        await conn.close();
      }
    });

    it("should not reject returned promise when queryWithOptions fails with a callback (#181)", async () => {
      const conn = await testConnection();
      try {
        let cbError: any = null;
        const promise = conn.queryWithOptions("SELECT nonexistent_col_cb_181 FROM pg_class", {}, (_res: any, err: any) => {
          cbError = err;
        });

        // Awaiting the returned promise must resolve (not reject) because the callback handles the error
        await promise;
        assert(cbError !== null, "Callback should receive the SQL error");
        assert(cbError.message.includes("nonexistent_col_cb_181"), `Unexpected error: ${cbError.message}`);
      } finally {
        await conn.close();
      }
    });
  });
});