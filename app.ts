var remote = require('@electron/remote');
var events = require('events');
var path = require('path');

require('./lib/node_lib');
(global as any).EventEmitter2 = require('./lib/event_emitter').EventEmitter2;
(global as any).logger = require('./app/logger').make('info');

RenderView = require('./app/components/render_view');

class UserError extends Error {
  
    description: string
  
  constructor(message, description = null) {
    super(message);
    this.description = description;
    Error.captureStackTrace(this, UserError);
  }
}



interface AppTab {
  instance: DbScreen,
  name: string,
  tabHandler: JQuery<HTMLElement>,
  content: JQuery<HTMLElement>,
  is_active: boolean,
  activate: () => void
}

interface App {
  root: string
  activeTab: number
  tabs: AppTab[]
  loginScreen?: LoginScreen;
  init: () => void;
  addTab: (name: string, contentHtml: string, instance: any) => void;
  closeCurrentTab: () => void;
  activateLoginTab: () => void;
  lastAddedTab: () => void;
  activeTabObj: () => AppTab;
  addConnectionTab: () => any;
  addDbScreen: (connection: Connection, connectionName: any, options: any) => void;
  addHelpScreen: () => void;
  helpScreenOpen: () => boolean;
  renderView: (viewName: string, options?: any) => JQuery<HTMLElement>;
  setSizes: () => void;
  startLoading: (message: string, timeout?: number, options?: any) => void;
  stopLoading: () => void;
  stopRunningQuery: () => void;
  openConnection: (options: any, connectionName?: string, callback?: Function) => void;
  humanErrorMessage: (error: any, options?: any) => string;

  on(event: string | symbol, listener: (...args: any[]) => void): this;
  removeListener(event: string | symbol, listener: (...args: any[]) => void): this;

  activateTab: (index: number) => void;
  closeTab: (index) => void;
  currentTab?: AppTab;

  log?: any;
  logger?: any;
  remote?: any;
  emit?: (eventName, ...any) => void;
  logEvents?: any[];
  helpScreen?: HelpScreen;
  snippersWin?: any;
  historyWin?: any;
  vendorPath: string;
  cliConnectString?: string;
  UserError?: typeof UserError;
  isFocused: boolean;
}


global.App = {
  root: remote.app.getAppPath(),
  vendorPath: `vendor/${process.platform}`,

  activeTab: null,
  tabs: [], // {name, content, is_active}
  isFocused: true,

  init: function () {
    RenderView.pugCacheLoad();
    this.container = $('#content');
    this.tabsContainer = $('#tabs');
    // skip first page
    this.addConnectionTab();
    this.activateTab(0);

    logger.info('Loaded in ' + (Date.now() - remote.app.ApplicationStart) + 'ms');
    console.log('Loaded in ' + (Date.now() - remote.app.ApplicationStart) + 'ms');
    /* auto connect, for development *\/

    this.loginScreen.onFormSubmit(false, () => {
      setTimeout(() => {
        this.activeTabObj().instance.view.databaseSelect.val('ds2').change();
      }, 50);
    });

    /* --- auto connect */

    this.setSizes();
    $(window).trigger('window-ready');
  },

  addTab: function (name, contentHtml, instance) {
    var closeA = dom.a({ class: 'close' });
    var tab = dom.div({ class: 'tab' }, name, closeA);
    $u(this.tabsContainer).prepend(tab);

    var contentTree = dom.div({ class: 'tabContent' });
    if (typeof contentHtml == "string") {
      contentTree.innerHTML = contentHtml;
    } else {
      $u(contentTree).append(contentHtml);
    }

    $u(contentTree).hide();
    $u(this.container).prepend(contentTree);

    var tabData = {
      instance: instance,
      name: name,
      tabHandler: $u(tab),
      content: $u(contentTree),
      is_active: false,
      activate: () => {
        if (App.tabs.indexOf(tabData) == -1) {
          logger.info('Try to activate removed tab', tabData);
        }
        App.activateTab(App.tabs.indexOf(tabData));
      }
    };

    this.tabs.unshift(tabData);
    if (this.activeTab !== null) this.activeTab += 1;

    tabData.tabHandler.bind('click', () => {
      tabData.activate();
    });

    $u(closeA).bind('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      App.closeTab(App.tabs.indexOf(tabData));
    });

    return tabData;
  },

  closeTab: function(index) {
    var tab = this.tabs[index];
    tab.tabHandler.remove();
    tab.content.remove();
    if (tab.instance.destroy) tab.instance.destroy();
    this.tabs.splice(index, 1);

    if (this.activeTab == index) {
      if (this.activeTab == 0 && this.tabs.length == 0) {
        this.activeTab = null;
        this.addConnectionTab();
      } else if (this.activeTab == 0 && this.tabs.length > 0) {
        this.activeTab = null;
        this.activateTab(index);
      } else if (this.activeTab == index) {
        this.activeTab = null;
        this.activateTab(index - 1);
      }
    } else if (this.activeTab > index) {
      this.activeTab -= 1;
    }
  },

  closeCurrentTab: function () {
    if (this.tabs[this.activeTab].instance instanceof LoginScreen) {
      console.log("Can not close 'Connection' tab");
    } else {
      this.closeTab(this.activeTab);
    }
  },

  activateLoginTab: function () {
    if (this.tabs[this.activeTab].instance instanceof LoginScreen) {
      console.log("Current tab is 'Connection' tab");
    } else {
      this.tabs.forEach((tab, tabIndex) => {
        if (tab.instance instanceof LoginScreen) {
          this.activateTab(tabIndex);
        }
      });
    }
  },

  lastAddedTab: function () {
    return this.tabs[this.tabs.length - 1];
  },

  activateTab: function (idx) {
    if (!this.tabs[idx]) throw "There is no tab with index " + idx;

    if (this.activeTab !== null) {
      this.currentTab.tabHandler.removeClass('active');
      this.currentTab.content.hide();
    }

    this.activeTab = idx;
    this.tabs[idx].tabHandler.addClass('active');
    this.tabs[idx].content.show();
    this.emit('tab.changed', idx);

    if (this.tabs[idx].instance && this.tabs[idx].instance.checkConnectionIfStale && this.isFocused) {
      this.tabs[idx].instance.checkConnectionIfStale();
    }
  },

  activeTabObj: function () {
    return this.tabs[this.activeTab];
  },

  addConnectionTab: function() {
    this.loginScreen = new LoginScreen(this.cliConnectString);
    var tab = this.addTab('Connection', this.loginScreen.content, this.loginScreen);
    tab.tabHandler.find('.close').hide();
    return tab;
  },

  addDbScreen: function(connection, connectionName, options) {
    if (connectionName == '') connectionName = false;
    var dbs = new DbScreen(connection, options);
    return this.addTab(connectionName || 'DB', dbs.view.content, dbs);
  },

  addHelpScreen: function() {
    this.helpScreen = new HelpScreen();
    return this.addTab('Help', this.helpScreen.content, this.helpScreen);
  },

  helpScreenOpen: function () {
    if (!this.helpScreen) return false;

    var tabs = this.tabs.filter((tab) => {
      if (tab.instance == this.helpScreen) {
        return true;
      }
      return false;
    });

    return !!tabs.length;
  },

  renderView: function (file, options) {
    return RenderView.renderView(file, options);
  },

  setSizes: function() {
    var height = window.innerHeight;
    var topOffset = $u('body > #tabs').outerHeight(true) || 0;
    $u('body > #content').css('height', (height - topOffset) + 'px');
  },

  startLoading: function (message, timeout, options) {
    if (!options) options = {};

    if (this.loader) this.loader.hide();
    this.stopLoading();

    this.loader = this.renderView('_loader', {
      message: message,
      cancel: options.cancel
    });

    if (options.cancel) {
      $u(this.loader).find('a.cancel-btn').on('click', () => {
        options.cancel();
      });
    }

    $u(window.document.body).append(this.loader);

    if (timeout === undefined || timeout === null) timeout = 300;

    this.loaderTimeout = setTimeout(() => {
      delete this.loaderTimeout;
      this.loader.addClass('appear');
    }, timeout);
  },

  stopLoading: function () {
    if (this.loader) {
      if (this.loaderTimeout) clearTimeout(this.loaderTimeout);
      var loader = this.loader;
      delete this.loader;
      loader.removeClass('appear');
      setTimeout(() => {
        loader.remove();
      }, 250);
    }
  },

  stopRunningQuery: function () {
    if (this.currentTab.instance.connection) {
      this.currentTab.instance.connection.stopRunningQuery();
    }
  },

  openConnection: function (options, connectionName, callback) {
    var showConnectionError = true;
    var runCallback = true;

    this.startLoading("Connecting...", 500, {
      cancel() {
        App.stopRunningQuery();
        App.stopLoading();
        showConnectionError = false
        if (callback) callback(false);
        runCallback = false
      }
    });
    //this.startLoading("Connecting...");

    if (typeof options == 'string') {
      options = Connection.parseConnectionString(options);
      if (!connectionName) {
        if (options.tab_name && options.tab_name != "") {
          connectionName = options.tab_name;
        } else if (options.ssh_host && (!options.host || options.host == 'localhost' || options.host == '127.0.0.1')) {
          connectionName = options.ssh_host;
        } else {
          connectionName = options.host;
        }
      }
    }

    var conn = new Connection();
    conn.connectToServer(options, (status, error) => {
      this.stopLoading();
      if (status) {
        if (!connectionName && conn.options.tab_name) {
          connectionName = conn.options.tab_name;
        }
        var tab = this.addDbScreen(conn, connectionName, options);
        tab.activate();
        if (callback && runCallback) callback(tab);
      } else {
        var errorDetail = this.humanErrorMessage(error, options);
        (window as any).__postbirdRpc?.logDevError?.({
          type: "CONNECTION_ERROR",
          message: error?.message || String(error),
          detail: typeof errorDetail === "string" ? errorDetail.replace(/<br>/g, "\n") : undefined,
          stack: error?.stack,
        }).catch?.(() => {});

        if (showConnectionError) {
          $u.alertError("Connection error", {
            detail: errorDetail
          });
        } else {
          console.error(error)
        }
        //window.alertify.alert(this.humanErrorMessage(message));
        if (callback && runCallback) callback(false);
      }
    });
  },

  humanErrorMessage: (error, options: any = {}) => {
    if (!error) return "Unknown error";
    var msg = error.message || String(error);
    var details = msg;

    if (msg.includes("connect ECONNREFUSED")) {
      var target = (error.originalHost && error.originalPort) ? `${error.originalHost}:${error.originalPort}` : "";
      if (target) {
        details = `Connection refused (${target}).\nMake sure PostgreSQL is running on the remote server and accessible on that port.`;
      } else {
        details = `Connection refused (${msg}).\nMake sure PostgreSQL is running and accessible on the specified host and port.`;
      }
    } else if (msg.match(/getaddrinfo ENOTFOUND\s*(.+)?/)) {
      var host = msg.match(/getaddrinfo ENOTFOUND\s*(.+)?/);
      details = `Can not resolve host '${host && host[1] ? host[1] : ""}'`;
    } else if (msg.match(/connect ENOENT\s*(.+)?/)) {
      var socket = msg.match(/connect ENOENT\s*(.+)?/);
      details = `Unix socket not found at ${socket && socket[1] ? socket[1] : ""}`;
    }

    if (options.showQuery && error.query) {
      details += `\n\nSQL:\n${error.query}`;
    }

    var hasSsh = Boolean(error.sshStatus || options.ssh_host);
    if (hasSsh) {
      var sshStatus = error.sshStatus || (error.dbStatus ? "OK" : "Error");
      var dbStatus = error.dbStatus || (sshStatus === "OK" ? "Error" : "Not attempted");
      return `SSH Tunnel: ${sshStatus}\nDB Connection: ${dbStatus}\n\n${details}`;
    }

    return `DB Connection: Error\n\n${details}`;
  },

  
  on(event, listener) {
    return events.EventEmitter.prototype.on.apply(this, arguments);
  },
  removeListener(event, listener) {
    return events.EventEmitter.prototype.removeListener.apply(this, arguments);
  },
  
};

Object.defineProperty(App, "currentTab", {
  get: function () {
    return this.activeTabObj();
  },

  set: function (tab_or_id) {
    if (typeof tab_or_id == 'number') {
      this.activateTab(tab_or_id);
    } else {
      if (this.tabs.indexOf(tab_or_id) != -1) {
        this.activateTab(this.tabs.indexOf(tab_or_id));
      } else {
        throw "object is not in App.tabs";
      }
    }
  }
});

Object.defineProperty(App, "currentTable", {
  get: function () {
    if (this.currentTab && this.currentTab.instance) {
      return this.currentTab.instance.table;
    } else {
      return null;
    }
  }
});

Object.setPrototypeOf(global.App, new events.EventEmitter);

global.App.remote = remote;

global.App.emit = function () {
  //if (!this._events[eventName]) {
  //  console.log("Fire event '" + eventName + "' but no listeners");
  //}
  var fn = events.EventEmitter.prototype.emit;
  fn.apply(this, arguments);
}

global.App.logEvents = [];
global.App.logger = new EventEmitter2({
  wildcard: true
});

global.App.log = function App_log() {
  return this.logger.emit.apply(this.logger, arguments);
}.bind(App);

global.App.logger.onAny((ev, ...args) => {
  if (args[2] && args[2] instanceof Error) {
    args[2] = {
      message: args[2].message
    };
  }
  var event = {type: ev, time: (new Date()), args: args};
  global.App.logEvents.push(event);
  //if (global.App._events["log.message"]) {
    global.App.emit("log.message", event);
  //}
});


global.App.UserError = UserError;
