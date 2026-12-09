var sqlClient = require('../lib/sql_client');
var url = require('url');
var util = require('util');
var semver = require('../lib/semver').default || require('../lib/semver');
var colors = require('../lib/colors').safe;
colors.enabled = true;
var connectionStringLib = require('../lib/connection_string').default || require('../lib/connection_string');
var SshConnect = require('../lib/ssh_connect');
var electronRemote = require('@electron/remote');

// Change postgres' type parser to use moment instance instead of js Date instance
// because momentjs object has timezone information as in original string (js Date object always use local timezone)
var types = sqlClient.types;
var moment = require('moment');

var TIMESTAMPTZ_OID = 1184;
var TIMESTAMP_OID = 1114;
var customDateParser = (val: any) => {
  if (val === null) {
    return null;
  } else {
    var date = moment.parseZone(val);
    date.origValueString = val;
    return date;
  }
};

types.setTypeParser(TIMESTAMPTZ_OID, customDateParser);
types.setTypeParser(TIMESTAMP_OID, customDateParser);



interface FieldDef {
    name: string;
    tableID: number;
    columnID: number;
    dataTypeID: number;
    dataTypeSize: number;
    dataTypeModifier: number;
    format: string;
}

interface QueryResultBase {
    command: string;
    rowCount: number;
    oid: number;
    fields: FieldDef[];
}

interface QueryResult extends QueryResultBase {
    rows: any[];
}


class Connection {
  
    className: string
    history: HistoryRecord[]
    logging: boolean
    printTestingError: boolean
    server: Model.Server // Model.Server
    connection: ClientExt
    notificationCallbacks: Function[]
    _serverVersionFull: string
    _serverVersion: string
    connectString: string
    options: ConnectionOptions
    startQuery: string
    isCockroach: boolean
    onDisconnect?: Function
    onConnected?: Function
    sshConnection?: typeof SshConnect
    reconnectDialogVisible?: boolean
    connectionState: 'disconnected' | 'connecting' | 'connected' | 'checking'
    lastSuccessfulQueryAt: number
    connectionLostError?: Error
    connectionCheckPromise: Promise<boolean> | null
    connectionGeneration: number

    static PG: any
    public static instances: Connection[]
  

  constructor() {
    this.className = 'Connection';
    this.history = []
    this.logging = true;
    this.printTestingError = true;
    this.server = new Model.Server(this);

    //this.options = options;
    this.connection = null;
    Connection.instances.push(this);
    this.notificationCallbacks = [];
    this.connectionState = 'disconnected';
    this.lastSuccessfulQueryAt = 0;
    this.connectionCheckPromise = null;
    this.connectionGeneration = 0;
  }

  static get defaultDatabaseName() {
    return 'template1';
  }

  static sanitizePostgresUrl(input: string): string {
    return connectionStringLib.sanitizePostgresUrl(input);
  }

  static parseConnectionString(postgresUrl : string ) : ConnectionOptions  {
    return connectionStringLib.parseConnectionString(postgresUrl);
  }

  static generateConnectionString(options) {
    return connectionStringLib.generateConnectionString(options);
  }

  connectToServer(options : string | ConnectionOptions , callback? : (success: boolean, error?: Error) => void ) {
    let origOptionsObj: any = typeof options === 'object' ? options : null;
    if (typeof options == 'object' && options.url) {
      options = options.url;
    }

    if (typeof options == 'object' && !options.url) {
      if (options.sql_query) {
        this.startQuery = options.sql_query;
      }
      // set defaults
      this.connectString = Connection.generateConnectionString(options);
    } else if (typeof options == 'string') {
      this.connectString = options;
      options = Connection.parseConnectionString(this.connectString);
      if (origOptionsObj) {
        if (origOptionsObj.read_only !== undefined) options.read_only = Boolean(origOptionsObj.read_only);
        if (origOptionsObj.connection_name) options.connection_name = origOptionsObj.connection_name;
      }
    }

    this.connectString = this.connectString.replace(/(\?|&)ssl=1/, '$1ssl=verify-full');

    logger.info('Connecting to', this.connectString);

    let closePrevPromise: Promise<any> = Promise.resolve();
    if (this.connection) {
      if (!this.connection.ended) {
        closePrevPromise = Promise.resolve(this.connection.end()).catch((e) => {
          console.warn('Error closing previous connection:', e);
        });
      }
      delete this.connection; // = null;
    }

    this.options = options;
    this.connectionGeneration++;
    this.connectionState = 'connecting';
    this.connectionCheckPromise = null;

    if (options.ssh_host && !this.sshConnection) {
      this.sshConnection = new SshConnect();
      return closePrevPromise.then(() => this.sshConnection.connectTo(options)).then(tunnel => {
        console.log('ssh tunnel', tunnel);
        var isLocal = !this.options.host || this.options.host === 'localhost' || this.options.host === '127.0.0.1';
        this.options.tab_name = this.options.tab_name || (isLocal ? options.ssh_host : this.options.host);
        if (!this.options._originalHost) {
          this.options._originalHost = this.options.host;
          this.options._originalPort = this.options.port;
        }
        const originalHost = this.options._originalHost;
        const originalPort = this.options._originalPort;
        this.options.host = tunnel.host;
        this.options.port = tunnel.port;

        var connStr = Connection.generateConnectionString(this.options);
        this.connection = this._initConnection(connStr);
        return this._startConnection(this.options, (success, error) => {
          if (!success) {
            this.sshConnection.disconnect();
            if (error) {
              error.sshStatus = "OK";
              error.dbStatus = "Error";
              error.originalHost = originalHost;
              error.originalPort = originalPort;
            }
          }
          callback && callback(success, error);
        });
      }).catch(error => {
        console.error(error);
        this.markDisconnected(error);
        if (error) {
          error.sshStatus = "Error";
          error.dbStatus = "Not attempted";
        }
        callback && callback(false, error);
        App.log("connect.error", this, JSON.parse(JSON.stringify(options)), error);
        if (!callback) throw error;
      });
    } else {
      this.connection = this._initConnection(this.connectString);
      return closePrevPromise.then(() => {
        return this._startConnection(options, (success, error) => {
          if (!success && error) {
            error.dbStatus = "Error";
          }
          callback && callback(success, error);
        });
      });
    }
  }

  _startConnection(options, callback) {
    this.connection.on('error', (e) => { this.onConnectionLost(e) });

    this.connection.on('connect', client => {
      if (!client.postbirdEventsInit) {
        client.on('notification', (msg) => {
          this.notificationCallbacks.forEach((fn) => {
            fn(msg);
          });
          App.log("notification.recieved", msg);
        });

        client.postbirdEventsInit = true;
      }
    })

    return this.serverVersion().then(version => {
      App.log("connect.success", JSON.parse(JSON.stringify(options)));

      if (this.logging) {
        console.log("Server version is", version);
      }

      var initQueries: string[] = [];
      if (this.options && (this.options.read_only || this.options.readOnly)) {
        initQueries.push('SET default_transaction_read_only = on; SET SESSION CHARACTERISTICS AS TRANSACTION READ ONLY;');
      }
      if (this.startQuery) {
        initQueries.push(this.startQuery);
      }

      if (initQueries.length > 0) {
        var fullQuery = initQueries.join('\n');
        this.query(fullQuery, (res, error) => {
          if (error) {
            var formattedError = new Error(`Start query: ${fullQuery}\n\nError: ${error.message}${error.hint ? "\n----\n" + error.hint : ''}`);
            this.markDisconnected(formattedError);
            callback && callback(false, formattedError);
            Promise.reject(error);
          } else {
            this.markConnected();
            callback && callback(true);
            Promise.resolve(true);
          }
        });
      } else {
        this.markConnected();
        callback && callback(true);
        Promise.resolve(true);
      }
    }).catch(error => {
      this.markDisconnected(error);
      callback && callback(false, error);
      App.log("connect.error", this, JSON.parse(JSON.stringify(options)), error);
    });
  }

  _initConnection(connectString) : ClientExt  {
    delete this._serverVersion;
    delete this._serverVersionFull;

    var clientConfig: any = Connection.parseConnectionString(connectString);

    clientConfig.idleTimeoutMillis = 600000;
    clientConfig.max = clientConfig.database === 'template1' ? 1 : (clientConfig.max || 3);

    // if (clientConfig.ssl == 'require') {
    //
    // }

    // clientConfig.log = (a, b, c) => { console.log('Pool:', a, b, c); }
    var pool = new sqlClient.Pool(clientConfig);

    return pool as any;
  }

  onConnectionLost(error) {
    this.markDisconnected(error);

    if (this.onDisconnect) {
      this.onDisconnect(error);
    } else {
      var dialog = electronRemote.dialog;
      var message = (error && error.message ? error.message : String(error)).replace(/\n\s+/g, "\n") + "\nTo re-open connection, use File -> Reconnect";
      dialog.showErrorBox("Server Connection Error", message);
    }
  }

  switchDb(database : string , callback ? : (success: boolean, error?: Error) => void ) {
    this.options.database = database;
    return this.connectToServer(this.options, callback);
  }

  query(sql, callback  ?: Function ) : Promise<QueryResult>  {
    return this.queryWithOptions(sql, {}, callback);
  }

  queryWithOptions(sql, options, callback ?: Function ) : Promise<QueryResult>  {
    options.text = sql;
    if (this.logging) logger.print("SQL: " + colors.green(sql) + "\n");

    var historyRecord : HistoryRecord  = { sql: sql, date: (new Date()), state: 'running', time: -1 };
    this.history.push(historyRecord);
    App.log("sql.start", historyRecord);
    var time = Date.now();
    var startStack = new Error().stack;

    return new Promise((resolve, reject) => {
      var queryCallback = (error, result) => {
        historyRecord.time = Date.now() - time;
        if (this.logging) logger.print("SQL:" + colors.green(" Done ") + historyRecord.time + "\n");

        if (global.TESTING && this.printTestingError && error) {
          if (this.logging) logger.print("FAILED: " + colors.yellow(sql) + "\n");
          logger.error(error);
        }

        if (error) {
          var customTimeoutError = options.query_timeout && error.message == 'Query read timeout';
          error.stack = error.stack + "\n" + startStack.substring(startStack.indexOf("\n") + 1);
          historyRecord.error = error;
          historyRecord.state = 'failed';
          App.log("sql.failed", historyRecord);
          error.query = sql;
          if (this.logging && !customTimeoutError) {
            console.error("SQL failed", sql);
            console.error(error);
          }
          //if (query) query.state = 'error';
          if (callback) callback(result, error);
          if (!customTimeoutError) {
            this.onConnectionError(error);
          }
          if (callback) {
            resolve(result);
          } else {
            reject(error);
          }
        } else {
          this.markConnected();
          historyRecord.state = 'success';
          App.log("sql.success", historyRecord);
          result.time = historyRecord.time;
          //console.log(result);
          if (callback) callback(result);
          resolve(result);
        }
      };

      this.connection.query(options, queryCallback);
    });
  }

  q(sql : string , ...params : any[]  ) : Promise<QueryResult>  {
    var callback = undefined;
    if (typeof params[params.length - 1] == 'function') {
      callback = params.pop();
    }

    const query = params.length ? util.format(sql, ...params) : sql;
    return this.query(query, callback);
  }

  serverVersion(callback  ?: Function ) {
    if (this._serverVersion != undefined) {
      callback && callback(this._serverVersion, this._serverVersionFull);
      return Promise.resolve(this._serverVersion);
    }

    var cockroachPort = parseInt(String(this.options.port)) > 26000;

    if (this.connection.native && this.connection.native.pq.serverVersion && !cockroachPort) {
      var intVersion = this.connection.native.pq.serverVersion();
      var majorVer = ~~ (intVersion / 10000);
      var minorVer = ~~ (intVersion % 10000 / 100);
      var patchVer = intVersion % 100;
      this._serverVersion = [majorVer, minorVer, patchVer].join(".");

      // convert "10.4," to 10.4
      if (this._serverVersion.match(/,$/)) {
        this._serverVersion = this._serverVersion.replace(/,$/, '');
      }

      // convert 11.1 to 11.1.0
      if (this._serverVersion.match(/^\d+\.\d+$/)) {
        this._serverVersion += '.0'
      }

      callback && callback(this._serverVersion);
      return Promise.resolve(this._serverVersion);
    }

    // console.log("Client don't support serverVersion, getting it with sql");

    return this.server.fetchServerVersion().then(version => {
      if (version.match(/CockroachDB/i)) {
        this.isCockroach = true;
        this._serverVersion = '9.5.0';
      } else {
        this._serverVersion = version.split(" ")[1];
      }

      // convert "10.4," to 10.4,
      if (this._serverVersion.match(/,$/)) {
        this._serverVersion = this._serverVersion.replace(/,$/, '');
      }

      // convert 11.1 to 11.1.0
      if (this._serverVersion.match(/^\d+\.\d+$/)) {
        this._serverVersion += '.0';
      }

      this._serverVersionFull = version;
      callback && callback(this._serverVersion, this._serverVersionFull);
      return Promise.resolve(this._serverVersion);
    });
  }

  supportMatViews() {
    return !this.isCockroach && semver.gt(this._serverVersion, "9.3.0");
  }

  supportPgCollation() {
    return !this.isCockroach && semver.gte(this._serverVersion, "9.3.0");
  }

  supportPgIndexIndisvalid() {
    return semver.gte(this._serverVersion, "8.2.0");
  }

  supportPgRelationSize() {
    return !this.isCockroach && semver.gte(this._serverVersion, "8.1.0");
  }

  supportVectorAsArray() {
    return semver.gte(this._serverVersion, "8.1.0");
  }

  supportColMaxLength() {
    return !this.isCockroach;
  }

  supportColDefault() {
    return !this.isCockroach;
  }

  supportCtid() {
    return !this.isCockroach;
  }

  supportClassRelhasoids() {
    return this.isCockroach || semver.lt(this._serverVersion, "12.0.0");
  }

  supportRepack() {
    return !this.isCockroach && Boolean(this._serverVersion) && semver.gte(this._serverVersion, "19.0.0");
  }

  tablesAndSchemas() {
    var data = {};
    var sql = "SELECT * FROM information_schema.tables order by table_schema != 'public', table_name;";
    return this.query(sql).then(rows => {
      rows.rows.forEach(dbrow => {
        if (!data[dbrow.table_schema]) data[dbrow.table_schema] = [];

        if (Model.Table.typeAliasess[dbrow.table_type]) {
          dbrow.table_type = Model.Table.typeAliasess[dbrow.table_type];
        }

        data[dbrow.table_schema].push(dbrow);
      });
      return data;
    });
  }

  async findSequences(schema  ?: string , table  ?: string ) {
    var where = schema && table ? `AND ns.nspname = '${schema}' AND seq.relname = '${table}'` : '';
    var sql = `
      select ns.nspname as table_schema, seq.relname as table_name, 'SEQUENCE' as table_type,
        tab.relname as dep_table, attr.attname as dep_column, pg_get_expr(adbin, adrelid) as dep_def_value
      from pg_class as seq
      join pg_namespace as ns on (ns.oid = seq.relnamespace)
      left join pg_depend as dep on (seq.oid = dep.objid and deptype != 'n')
      left join pg_class as tab on (dep.refobjid = tab.oid)
      left join pg_attribute as attr on (attr.attnum = dep.refobjsubid and attr.attrelid = dep.refobjid)
      left join pg_attrdef as attrdef on (attrdef.adrelid = tab.oid and attrdef.adnum = attr.attnum)
      where seq.relkind = 'S' ${where}
      order by table_schema, table_name;
    `;

    return await this.query(sql);
  }

  async findNonSerialSequences() {
    var allSequences = await this.findSequences();
    var data = {};
    for (let row of allSequences.rows) {
      if (this.isSeqIndependent(row)) {
        if (!data[row.table_schema]) data[row.table_schema] = [];
        data[row.table_schema].push(row);
      }
    };

    return data;
  }

  isSeqIndependent(sequence) {
    if (!sequence.dep_def_value) {
      return true;
    } else {
      var expect = new RegExp(`^nextval\\(('${sequence.table_schema}'\.)?'${sequence.table_name}.+\\)`);
      return !sequence.dep_def_value.match(expect);
    }
  }

  mapViewsAsTables() {
    if (!this.supportMatViews()) {
      return Promise.resolve([]);
    }

    var data = {};
    var sql = "select schemaname as table_schema, matviewname as table_name, 'MATERIALIZED VIEW' as table_type " +
              "from pg_matviews " +
              "order by schemaname != 'public', matviewname";

    return this.query(sql).then(result => {
      result.rows.forEach((dbrow) => {
        if (!data[dbrow.table_schema]) data[dbrow.table_schema] = [];
        data[dbrow.table_schema].push(dbrow);
      });
      return data;
    });
  }

  tableSchemas(callback : Function ) {
    var sql = "SELECT table_schema FROM information_schema.tables GROUP BY table_schema " +
              "ORDER BY table_schema != 'public'";
    return this.query(sql, (rows) => {
      var data = rows.rows.map((dbrow) => {
        return dbrow.table_schema;
      });
      callback(data);
    })
  }

  getExtensions() : Promise<any>  {
    return this.q('select * from pg_available_extensions order by name;');
  }

  installExtension(extension : string , callback : Function ) {
    return this.q('CREATE EXTENSION "%s"', extension, callback);
  }

  uninstallExtension(extension : string , callback : Function ) {
    return this.q('DROP EXTENSION "%s"', extension, callback);
  }

  queryMultiple(queries : string[] , callback : Function ) {
    var leftQueries = queries.slice();
    var conn = this;

    var lastResult;

    var runner = function () {
      if (leftQueries.length == 0) {
        callback(lastResult);
        return;
      }

      var sql = leftQueries.shift();
      conn.query(sql, (reuslt, error) => {
        if (error) {
          callback(reuslt, error);
        } else {
          lastResult = reuslt;
          runner();
        }
      });
    };

    runner();
  }

  dropUserFunctions(namespace : string , callback : Function ) {
    if (typeof callback == 'undefined' && typeof namespace == 'function') {
      callback = namespace;
      namespace = undefined;
    }
    if (!namespace) namespace = 'public';

    var sql = "SELECT 'DROP ' || (CASE WHEN proisagg THEN 'AGGREGATE' ELSE 'FUNCTION' END) || " +
          "' IF EXISTS ' || ns.nspname || '.' || proname || '(' || oidvectortypes(proargtypes) || ');' as cmd " +
          "FROM pg_proc INNER JOIN pg_namespace ns ON (pg_proc.pronamespace = ns.oid) " +
          "WHERE ns.nspname = '%s'  order by proname;"

    this.q(sql, namespace, (result, error) => {
      if (error) {
        callback(result, error);
      } else {
        if (result.rows.length) {
          var dropSql = [];
          result.rows.forEach((row) => {
            dropSql.push(row.cmd);
          });
          this.queryMultiple(dropSql, callback);
        } else {
          callback(result);
        }
      }
    });
  }

  dropAllSequesnces(callback : Function ) {
    var sql = "SELECT 'drop sequence ' || c.relname || ';' as cmd FROM pg_class c WHERE (c.relkind = 'S');";

    this.q(sql, (result, error) => {
      if (error) {
        callback(result, error);
      } else {
        if (result.rows.length) {
          var dropSql = [];
          result.rows.forEach((row) => {
            dropSql.push(row.cmd);
          });
          this.queryMultiple(dropSql, callback);
        } else {
          callback(result);
        }
      }
    });
  }

  async close(callback  ?: Function ) {
    this.connectionGeneration++;
    this.markDisconnected();

    if (this.connection) {
      await this.connection.end()
    }

    if (this.sshConnection) {
      this.sshConnection.disconnect();
      delete this.sshConnection;
    }

    if (this.options && (this.options as any)._originalHost) {
      this.options.host = (this.options as any)._originalHost;
      this.options.port = (this.options as any)._originalPort;
    }

    var index = (Connection as any).instances.indexOf(this);
    if (index != -1) {
      (Connection as any).instances.splice(index, 1);
    }

    callback && callback();
  }

  static async closeAll(): Promise<void> {
    const list = [...((Connection as any).instances || [])];
    await Promise.all(
      list.map(async (conn) => {
        try {
          await conn.close();
        } catch (err) {
          console.error("[Connection.closeAll Error]", err);
        }
      })
    );
  }

  reconnect(callback : (success: boolean, error?: Error) => void ) {
    return this.close().then(() => {
      return this.connectToServer(this.options, callback);
    });
  }

  markConnected () {
    const wasDisconnected = this.connectionState === 'disconnected';
    this.connectionState = 'connected';
    this.lastSuccessfulQueryAt = Date.now();
    delete this.connectionLostError;
    if (wasDisconnected && this.onConnected) {
      this.onConnected();
    }
  }

  markDisconnected (error?: Error) {
    this.connectionState = 'disconnected';
    if (error) {
      this.connectionLostError = error;
    }
    this.connectionCheckPromise = null;
  }

  isConnectionError(error: any): boolean {
    if (!error) return false;

    const code = String(error.code || '');
    const errno = String(error.errno || '');
    if (
      code === 'ECONNREFUSED' ||
      code === 'ECONNRESET' ||
      code === 'ETIMEDOUT' ||
      code === 'EPIPE' ||
      code === 'EHOSTUNREACH' ||
      code === 'ENETUNREACH' ||
      code === 'ERR_POSTGRES_CONNECTION_CLOSED' ||
      code === 'ERR_POSTGRES_CONNECTION_TIMEOUT' ||
      code === '57P01' || // admin_shutdown
      code === '57P02' || // crash_shutdown
      code === '57P03' || // cannot_connect_now
      code.startsWith('08') || // PostgreSQL Class 08 — Connection Exception
      errno === '57P01' ||
      errno === '57P02' ||
      errno === '57P03' ||
      errno.startsWith('08')
    ) {
      return true;
    }

    const msg = String(error.message || '');
    if (!msg) return false;

    return (
      msg.includes("server closed the connection unexpectedly") ||
      msg.includes("Unable to set non-blocking to true") ||
      msg.includes("Client has encountered a connection error and is not queryable") ||
      msg.includes("Connection terminated") ||
      msg.includes("Connection closed") ||
      msg.includes("Connection refused") ||
      msg.includes("Connection timed out") ||
      msg.includes("Connection ping timed out") ||
      msg.includes("Failed to connect") ||
      msg.includes("socket hang up") ||
      msg.includes("ECONNRESET") ||
      msg.includes("ECONNREFUSED") ||
      msg.includes("broken pipe")
    );
  }

  shouldCheckConnection(staleMs: number = 30000): boolean {
    return Boolean(
      this.connection &&
      this.connectionState !== 'disconnected' &&
      this.connectionState !== 'connecting' &&
      (
        this.connectionState === 'checking' ||
        !this.lastSuccessfulQueryAt ||
        Date.now() - this.lastSuccessfulQueryAt >= staleMs
      )
    );
  }

  pingIfStale(staleMs: number = 30000, timeoutMs: number = 3000): Promise<boolean> {
    if (!this.connection || this.connectionState === 'disconnected') {
      return Promise.reject(this.connectionLostError || new Error('Connection is disconnected'));
    }

    if (this.connectionState === 'checking' && this.connectionCheckPromise) {
      return this.connectionCheckPromise;
    }

    if (!this.shouldCheckConnection(staleMs)) {
      return Promise.resolve(false);
    }

    this.connectionState = 'checking';
    const pingGeneration = this.connectionGeneration;
    const pingConn = this.connection;
    const isCurrentPing = () => this.connectionGeneration === pingGeneration && this.connection === pingConn;

    const runPing = async (): Promise<boolean> => {
      try {
        if (typeof window !== 'undefined' && (window as any).__postbirdRpc && typeof (window as any).__postbirdRpc.ping === 'function') {
          const res = await (window as any).__postbirdRpc.ping((pingConn as any).config, timeoutMs);
          if (!isCurrentPing()) return false;
          if (res && res.ok) {
            this.markConnected();
            this.connectionCheckPromise = null;
            return true;
          }
          const err: any = new Error((res && res.error) || 'Connection ping failed');
          if (res && res.code) err.code = res.code;
          throw err;
        }

        // Direct SQL client fallback (e.g., Bun unit tests)
        let timer: ReturnType<typeof setTimeout> | null = null;
        try {
          const queryPromise = new Promise<void>((resolve, reject) => {
            pingConn.query('SELECT 1', (error) => {
              if (error) reject(error);
              else resolve();
            });
          });
          queryPromise.catch(() => {});

          const timeoutPromise = new Promise<never>((_, reject) => {
            timer = setTimeout(() => {
              const err: any = new Error(`Connection ping timed out after ${timeoutMs}ms`);
              err.code = 'ETIMEDOUT';
              reject(err);
            }, timeoutMs);
          });

          await Promise.race([queryPromise, timeoutPromise]);
          if (!isCurrentPing()) return false;
          this.markConnected();
          this.connectionCheckPromise = null;
          return true;
        } finally {
          if (timer !== null) clearTimeout(timer);
        }
      } catch (error: any) {
        if (!isCurrentPing()) return false;
        this.markDisconnected(error);
        throw error;
      }
    };

    this.connectionCheckPromise = runPing();
    return this.connectionCheckPromise;
  }

  onNotification(callback : Function ) {
    this.notificationCallbacks.push(callback);
  }

  onConnectionError(error : Error ) {
    if (this.isConnectionError(error)) {
      console.error(error);
      this.onConnectionLost(error);
    }
  }

  hasRunningQuery () {
    if (this.connection.native) {
      return !!this.connection._activeQuery;
    } else {
      return this.connection.activeQuery;
    }
  }

  stopRunningQuery() {
    var query;
    if (this.connection.native) {
      query = this.connection._activeQuery;
      if (query) {
        try {
          query.native.cancel((error) => {
            if (this.logging) {
              console.log('canceled', error);
            }
          });
        } catch (e) {
          console.error(e);
        }
      } else {
        console.log('no running query');
      }
    } else {
      (this.connection as any)._clients.forEach(poolClient => {
        if (poolClient.activeQuery) {
          var queryPid = poolClient.processID;
          var sql = `select pg_cancel_backend(${queryPid})`;
          // console.log(sql);
          this.connection.query(sql).then(res => {
            console.log('query canceled', res);
            setTimeout(() => {
              this.connection.query(`SELECT * FROM pg_stat_activity WHERE state = 'active' and pid = '${queryPid}';`).then(res => {
                // console.log('res', res);
                if (res.rows.length > 0) {
                  this.connection.query(`select pg_terminate_backend(${queryPid})`).then(res => {
                    console.log('query terminated', res);
                  }).catch(err => { console.error(err); });
                }
              }).catch(err => { console.error(err); });
            }, 2000);
          }).catch(err => { console.error(err); });
        }
      })
    }
  }
}

(global as any).Connection = Connection;

Connection.PG = sqlClient;
Connection.instances = [];
