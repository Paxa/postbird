require('./test_helper');

describe("Model.Server", () => {

  before(async () => {
    await testConnection();
  });

  afterEach(async () => {
    await cleanupSchema();
  });

  it("fetchServerVersion", async () => {
    var conn = getConnection();
    var version = await conn.server.fetchServerVersion();
    assert.contain(version, "PostgreSQL");
  });

  it("listDatabases and templates", async () => {
    var conn = getConnection();
    var dbs = await conn.server.listDatabases();
    assert.ok(Array.isArray(dbs));
    assert.contain(dbs, "postbird_test");

    var templates = await conn.server.databaseTemplatesList();
    assert.ok(Array.isArray(templates));
    assert.contain(templates, "template1");
  });

  it("avaliableEncodings", async () => {
    var conn = getConnection();
    var encodings = await conn.server.avaliableEncodings();
    assert.ok(Array.isArray(encodings));
    assert.contain(encodings, "UTF8");
  });

  it("getVariable", async () => {
    var conn = getConnection();
    var serverVer = await conn.server.getVariable("server_version");
    assert.ok(serverVer);
    assert.match(serverVer, /^\d+/);
  });

  it("listConnections", async () => {
    var conn = getConnection();
    var connections = await conn.server.listConnections();
    assert.ok(Array.isArray(connections));
    assert.ok(connections.length > 0);
    assert.ok(connections[0].datname !== undefined);
  });

  it("create, rename and drop database", async () => {
    var conn = getConnection();
    var dbName1 = "test_postbird_srv_tmp1";
    var dbName2 = "test_postbird_srv_tmp2";

    // Clean up if left from previous failed run
    try { await conn.server.dropDatabase(dbName1); } catch (e) {}
    try { await conn.server.dropDatabase(dbName2); } catch (e) {}

    // Switch back to postbird_test
    await conn.switchDb("postbird_test");

    await conn.server.createDatabase(dbName1);
    var dbsAfterCreate = await conn.server.listDatabases();
    assert.contain(dbsAfterCreate, dbName1);

    await conn.server.renameDatabase(dbName1, dbName2);
    var dbsAfterRename = await conn.server.listDatabases();
    assert.contain(dbsAfterRename, dbName2);
    assert.notContain(dbsAfterRename, dbName1);

    await conn.server.dropDatabase(dbName2);
    await conn.switchDb("postbird_test");
    var dbsAfterDrop = await conn.server.listDatabases();
    assert.notContain(dbsAfterDrop, dbName2);
  }, 15000);

  it("createDatabase succeeds when connected to template1 (issue #184)", async () => {
    var conn = getConnection();
    var dbName = "test_postbird_issue184_tmp";

    try { await conn.server.dropDatabase(dbName); } catch (e) {}

    try {
      await conn.switchDb("template1");
      assert.strictEqual(conn.connection.config.max, 1, "template1 pool should use max: 1");

      await conn.server.createDatabase(dbName, "", "UTF8");
      var dbs = await conn.server.listDatabases();
      assert.contain(dbs, dbName);
    } finally {
      try { await conn.server.dropDatabase(dbName); } catch (e) {}
      await conn.switchDb("postbird_test");
    }
  }, 15000);

  it("DbScreen.createDatabase avoids switching to template1 and switches away when on template1", async () => {
    require('../app/db_screen');
    const DbScreenClass = (global as any).DbScreen;

    // Case 1: connected to a normal database -> should NOT switch to template1
    const switchedTo1: string[] = [];
    const created1: any[] = [];
    const mockScreen1 = {
      database: "my_app_db",
      connection: {
        options: { database: "my_app_db" },
        switchDb: (db: string, cb?: Function) => {
          switchedTo1.push(db);
          cb && cb(true);
          return Promise.resolve();
        },
        server: {
          createDatabase: async (dbname: string, template: string, encoding: string) => {
            created1.push({ dbname, template, encoding });
            return { command: "CREATE" };
          }
        }
      },
      fetchDbList: async () => {},
      view: { databaseSelect: { val: () => ({ change: () => {} }) } }
    };

    await DbScreenClass.prototype.createDatabase.call(mockScreen1, { dbname: "test_db", template: "", encoding: "UTF8" });
    assert.deepEqual(switchedTo1, []);
    assert.deepEqual(created1, [{ dbname: "test_db", template: "", encoding: "UTF8" }]);

    // Case 2: connected to template1 -> should switch to postgres before creating database
    const switchedTo2: string[] = [];
    const created2: any[] = [];
    const mockScreen2 = {
      database: "template1",
      connection: {
        options: { database: "template1" },
        switchDb: (db: string, cb?: Function) => {
          switchedTo2.push(db);
          cb && cb(true);
          return Promise.resolve();
        },
        server: {
          createDatabase: async (dbname: string, template: string, encoding: string) => {
            created2.push({ dbname, template, encoding });
            return { command: "CREATE" };
          }
        }
      },
      fetchDbList: async () => {},
      view: { databaseSelect: { val: () => ({ change: () => {} }) } }
    };

    await DbScreenClass.prototype.createDatabase.call(mockScreen2, { dbname: "test_db", template: "", encoding: "UTF8" });
    assert.deepEqual(switchedTo2, ["postgres"]);
    assert.deepEqual(created2, [{ dbname: "test_db", template: "", encoding: "UTF8" }]);

    // Case 3: connected to template1 and 'postgres' DB does not exist -> falls back to template1 (max: 1)
    const switchedTo3: string[] = [];
    const created3: any[] = [];
    const mockScreen3 = {
      database: "template1",
      connection: {
        options: { database: "template1" },
        switchDb: (db: string, cb?: Function) => {
          switchedTo3.push(db);
          cb && cb(db === "template1", db === "postgres" ? new Error('database "postgres" does not exist') : undefined);
          return Promise.resolve();
        },
        server: {
          createDatabase: async (dbname: string, template: string, encoding: string) => {
            created3.push({ dbname, template, encoding });
            return { command: "CREATE" };
          }
        }
      },
      fetchDbList: async () => {},
      view: { databaseSelect: { val: () => ({ change: () => {} }) } }
    };

    await DbScreenClass.prototype.createDatabase.call(mockScreen3, { dbname: "test_db", template: "", encoding: "UTF8" });
    assert.deepEqual(switchedTo3, ["postgres", "template1"]);
    assert.deepEqual(created3, [{ dbname: "test_db", template: "", encoding: "UTF8" }]);

    // Case 4: cloning the currently connected DB -> switches to postgres first
    const switchedTo4: string[] = [];
    const created4: any[] = [];
    const mockScreen4 = {
      database: "my_app_db",
      connection: {
        options: { database: "my_app_db" },
        switchDb: (db: string, cb?: Function) => {
          switchedTo4.push(db);
          cb && cb(true);
          return Promise.resolve();
        },
        server: {
          createDatabase: async (dbname: string, template: string, encoding: string) => {
            created4.push({ dbname, template, encoding });
            return { command: "CREATE" };
          }
        }
      },
      fetchDbList: async () => {},
      view: { databaseSelect: { val: () => ({ change: () => {} }) } }
    };

    await DbScreenClass.prototype.createDatabase.call(mockScreen4, { dbname: "my_app_copy", template: "my_app_db", encoding: "UTF8" });
    assert.deepEqual(switchedTo4, ["postgres"]);
    assert.deepEqual(created4, [{ dbname: "my_app_copy", template: "my_app_db", encoding: "UTF8" }]);

    // Case 5: connected to postgres with template=postgres and switch to template1 fails -> throws instead of running on disconnected client
    let createCalled5 = false;
    const mockScreen5 = {
      database: "postgres",
      connection: {
        options: { database: "postgres" },
        switchDb: (_db: string, cb?: Function) => {
          cb && cb(false, new Error("permission denied for database template1"));
          return Promise.resolve();
        },
        server: {
          createDatabase: async () => {
            createCalled5 = true;
            return { command: "CREATE" };
          }
        }
      },
      fetchDbList: async () => {},
      view: { databaseSelect: { val: () => ({ change: () => {} }) } }
    };

    let threw5 = false;
    try {
      await DbScreenClass.prototype.createDatabase.call(mockScreen5, { dbname: "pg_copy", template: "postgres", encoding: "UTF8" });
    } catch (e: any) {
      threw5 = e.message.includes("permission denied");
    }
    assert.strictEqual(threw5, true);
    assert.strictEqual(createCalled5, false);
  });

});
