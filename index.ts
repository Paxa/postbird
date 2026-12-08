console.log("[INDEX.JS TOP] Starting Postbird initialization...");
global.errorReporter = require('./lib/error_reporter');
require('./lib/object_extras');

require('./lib/alertify');
require('./lib/node_lib');
require('./lib/sidebar_resize');
require('./lib/query_tab_resizer');
require('./lib/widgets/generic_table');
require('./lib/psql_runner');
require('./lib/sql_importer');
require('./lib/pg_dump_runner');
require('./lib/sql_exporter');
require('./lib/pg_type_names');
require('./lib/sql_snippets');
require('./lib/resizable_columns');
require('./lib/widgets/sparkline');
const theme = require('./lib/theme');
(global as any).PostbirdTheme = theme;

require('./app');
(global as any).Pane = require('./app/views/panes/all');
require('./app/connection');
require('./app/view_helpers');
require('./app/db_screen');
require('./app/login_components/login_postgres_url_form');
require('./app/login_components/login_standard_form');
require('./app/login_screen');
require('./app/help_screen');
require('./app/views/db_screen_view');

(global as any).Dialog = require('./app/views/dialogs/all');
(global as any).Model = require('./app/models/all');

require('./app/controllers/import_controller');
require('./app/controllers/export_controller');
require('./app/controllers/updates_controller');
require('./app/controllers/server_controller');

require('./app/views/history_window');

CliUtil = require('./lib/cli_util');
var electronRemote = require('@electron/remote');

(global as any).$u = window.$u = window.jQuery;


/*
global.$ = function (selector) {
  return document.querySelector(selector);
};
*/


require('./app/utils');

// eslint-disable-next-line
function reloadCss() {
  var queryString = '?reload=' + new Date().getTime();
  global.$u('link[rel="stylesheet"]').each(function () {
    this.href = this.href.replace(/\?.*|$/, queryString);
  });
}

//var gui = require('nw.gui');
//global.gui = gui;
global.electron = require('electron');

electron.ipcRenderer.on('open-file', function(event, message) {
  console.log('open-file', event, message);
});

$(window).on('window-ready', () => {
  electron.ipcRenderer.send('main-window-ready', {});
});

require('./app/top_menu');

$(document).ready(function() {
  console.log("[DOCUMENT READY] Initializing App...");
  (async function() {
    let extraPendingUrls: string[] = [];
    if (typeof window !== "undefined" && (window as any).__postbirdRpc?.getPendingOpenUrls) {
      try {
        const res = await Promise.race([
          (window as any).__postbirdRpc.getPendingOpenUrls(),
          new Promise<{ urls: string[] }>((resolve) => setTimeout(() => resolve({ urls: [] }), 1000)),
        ]);
        if (res && Array.isArray(res.urls) && res.urls.length > 0) {
          global.App.cliConnectString = res.urls[0];
          extraPendingUrls = res.urls.slice(1);
        }
      } catch {}
    }
    try {
      global.App.init();
      console.log("[DOCUMENT READY] App.init() succeeded!");
    } catch (err) {
      console.error("[DOCUMENT READY ERROR in App.init]:", err);
    }
    for (const url of extraPendingUrls) {
      if (typeof (window as any).__postbirdOpenUrl === "function") {
        (window as any).__postbirdOpenUrl(url);
      } else if (global.App && typeof global.App.openConnection === "function") {
        global.App.openConnection(url);
      }
    }
  })();
  //renderHome();
  $(window).bind('resize', function () {
    global.App.setSizes();
  });

  $u.makeDroppable(document.body, function (path) {
    var importer = new ImportController();
    importer.filename = path;
    importer.showImportDialog();
  });

  window.Mousetrap.bind("down", function () {
    GenericTable.keyPressed('down');
    return false;
  });

  window.Mousetrap.bind("up", function () {
    GenericTable.keyPressed('up');
    return false;
  });

  window.Mousetrap.bind(["backspace", "del"], function () {
    GenericTable.keyPressed('backspace');
  });

  electron.ipcRenderer.on('Snippet.insert', function(event, message) {
    console.log('Snippet.insert', event, message);
    (Pane.Content as any).insertSnippet(message);
  });

  setTimeout(function () {
    console.log("Checking updates info");
    (new UpdatesController).checkUpdates();
  }, 10000);

  /*
  var win = gui.Window.get();
  win.focus();

  win.on('closed', function() {
    if (global.App.snippersWin) {
      global.App.snippersWin.close();
    }
    if (global.App.historyWin) {
      global.App.historyWin.close();
    }
  });
  */

  var windowEvents = {
    focus: () => {
      document.body.classList.remove('unfocused');
      App.isFocused = true;
      if (App.currentTab && App.currentTab.instance && App.currentTab.instance.checkConnectionIfStale) {
        App.currentTab.instance.checkConnectionIfStale();
      }
    },
    blur: () => {
      document.body.classList.add('unfocused');
      App.isFocused = false;
    },
    visibilityChange: () => {
      if (document.visibilityState === 'visible') {
        windowEvents.focus();
      }
    }
  };

  var mainWindow = electronRemote.app.mainWindow;
  mainWindow.on('focus', windowEvents.focus);
  mainWindow.on('blur', windowEvents.blur);
  window.addEventListener('focus', windowEvents.focus);
  window.addEventListener('blur', windowEvents.blur);
  document.addEventListener('visibilitychange', windowEvents.visibilityChange);

  // used when we reload app, usually for development
  window.addEventListener('beforeunload', () => {
    mainWindow.removeListener('focus', windowEvents.focus);
    mainWindow.removeListener('blur', windowEvents.blur);
    window.removeEventListener('focus', windowEvents.focus);
    window.removeEventListener('blur', windowEvents.blur);
    document.removeEventListener('visibilitychange', windowEvents.visibilityChange);
  });

  if (mainWindow.isFocused()) {
    windowEvents.focus();
  } else {
    windowEvents.blur();
  }

  const cleanupTheme = theme.initTheme();
  window.addEventListener('beforeunload', cleanupTheme);
});
