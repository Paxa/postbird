require('./test_helper');

const remote = require('../electrobun/shims/remote');
const fs = require('../electrobun/shims/fs');

// Ensure $u is available in Node/Bun unit test environment
if (!(global as any).$u) {
  const createMockChain = (selector?: any): any => {
    const obj: any = {
      length: 1,
      selector,
      rawHtml: typeof selector === 'string' ? selector : '',
      append: () => obj,
      html: () => (obj.rawHtml || (typeof selector === 'string' ? selector : '')),
      find: () => obj,
      addClass: () => obj,
      removeClass: () => obj,
      off: () => obj,
      on: () => obj,
      bind: () => obj,
      unbind: () => obj,
      text: () => obj,
      forEach: (cb: any) => {},
      each: (cb: any) => {},
      scrollTop: 0,
      scrollHeight: 100,
      [0]: { scrollTop: 0, scrollHeight: 100, outerHTML: '<div></div>', innerHTML: '' },
    };
    return obj;
  };
  const mockJQuery: any = (sel: any) => createMockChain(sel);
  mockJQuery.html2collection = (html: string) => {
    const chain = createMockChain(html);
    chain.rawHtml = html;
    return chain;
  };
  mockJQuery.textInputMenu = () => {};
  (global as any).$u = window.$u = mockJQuery;
}

require('../app/views/history_window');

describe('Electrobun RPC, Shims & Menu Actions', () => {
  let originalRpc: any;
  let originalLastWritten: any;

  beforeEach(() => {
    originalRpc = (window as any).__postbirdRpc;
    originalLastWritten = (window as any).__lastWrittenFiles;
    (window as any).__lastWrittenFiles = {};
  });

  afterEach(() => {
    (window as any).__postbirdRpc = originalRpc;
    (window as any).__lastWrittenFiles = originalLastWritten;
    if (App.historyWin) {
      App.historyWin.close();
    }
  });

  describe('dialog.showOpenDialog', () => {
    it('should forward options and filters to __postbirdRpc.openFileDialog', async () => {
      let rpcCall: any = null;
      (window as any).__postbirdRpc = {
        openFileDialog: async (params: any) => {
          rpcCall = params;
          return { filePaths: ['/Users/pavel/dump.sql'] };
        },
      };

      let callbackResult: any = null;
      const res = await remote.dialog.showOpenDialog(
        {
          defaultPath: '/Users/pavel',
          filters: [
            { name: 'SQL Files', extensions: ['.sql', 'pgsql'] },
          ],
          properties: ['openFile', 'multiSelections'],
        },
        (files: string[]) => {
          callbackResult = files;
        }
      );

      assert(rpcCall !== null, 'RPC openFileDialog should have been called');
      assert.equal(rpcCall.startingFolder, '/Users/pavel');
      assert.equal(rpcCall.allowedFileTypes, 'sql,pgsql');
      assert.equal(rpcCall.canChooseFiles, true);
      assert.equal(rpcCall.allowsMultipleSelection, true);

      assert.deepEqual(callbackResult, ['/Users/pavel/dump.sql']);
      assert.equal(res.canceled, false);
      assert.deepEqual(res.filePaths, ['/Users/pavel/dump.sql']);
    });

    it('should handle cancel or empty selection gracefully', async () => {
      (window as any).__postbirdRpc = {
        openFileDialog: async () => ({ filePaths: [] }),
      };

      const res = await remote.dialog.showOpenDialog({ properties: ['openFile'] });
      assert.equal(res.canceled, true);
      assert.deepEqual(res.filePaths, []);
    });

    it('lib/dialogs openFileDialog should unpack filePaths array from RPC object', async () => {
      const { openFileDialog } = require('../lib/dialogs');
      (window as any).__postbirdRpc = {
        openFileDialog: async (params: any) => {
          assert.equal(params.allowedFileTypes, 'sql');
          return { canceled: false, filePaths: ['/tmp/test_import.sql'] };
        },
      };

      const files = await openFileDialog('.sql');
      assert(Array.isArray(files), 'openFileDialog must return an Array of strings');
      assert.equal(files.length, 1);
      assert.equal(files[0], '/tmp/test_import.sql');
    });

    it('lib/dom makeDroppable should support WebKit files without file.path via RPC writeFile', async () => {
      const { makeDroppable } = require('../lib/dom');
      let writtenFile: any = null;
      (window as any).__postbirdRpc = {
        writeFile: async (params: any) => {
          writtenFile = params;
          return { success: true };
        },
      };

      let droppedPath = '';
      const dummyEl = document.createElement('div');
      makeDroppable(dummyEl, (p) => {
        droppedPath = p;
      });

      // Simulate dropping a WebKit File object without file.path property
      const mockFile = {
        name: 'database_dump.sql',
        text: async () => 'CREATE TABLE test_drop (id int);',
      };

      const dropEvent = new Event('drop') as any;
      dropEvent.dataTransfer = { files: [mockFile] };
      dropEvent.preventDefault = () => {};
      dropEvent.stopPropagation = () => {};

      window.dispatchEvent(dropEvent);
      // Wait microtask for async text() and writeFile
      await new Promise(r => setTimeout(r, 20));

      assert(writtenFile !== null, 'writeFile should have been called for WebKit drop');
      assert(writtenFile.filePath.includes('database_dump.sql'));
      assert.equal(writtenFile.content, 'CREATE TABLE test_drop (id int);');
      assert.equal(droppedPath, writtenFile.filePath, 'Callback should receive the written temp file path');
    });
  });

  describe('dialog.showSaveDialog', () => {
    it('should forward save dialog options to __postbirdRpc.saveFileDialog', async () => {
      let rpcCall: any = null;
      (window as any).__postbirdRpc = {
        saveFileDialog: async (params: any) => {
          rpcCall = params;
          return { filePath: '/Users/pavel/export.csv' };
        },
      };

      let callbackResult: any = null;
      const res = await remote.dialog.showSaveDialog(
        {
          title: 'Export query result',
          message: 'Choose location',
          defaultPath: 'result.csv',
        },
        (path: string) => {
          callbackResult = path;
        }
      );

      assert(rpcCall !== null, 'RPC saveFileDialog should have been called');
      assert.equal(rpcCall.title, 'Export query result');
      assert.equal(rpcCall.message, 'Choose location');
      assert.equal(rpcCall.defaultPath, 'result.csv');

      assert.equal(callbackResult, '/Users/pavel/export.csv');
      assert.equal(res.canceled, false);
      assert.equal(res.filePath, '/Users/pavel/export.csv');
    });

    it('should handle cancel in save dialog gracefully', async () => {
      (window as any).__postbirdRpc = {
        saveFileDialog: async () => ({ filePath: null }),
      };

      const res = await remote.dialog.showSaveDialog({ defaultPath: 'dump.sql' });
      assert.equal(res.canceled, true);
      assert.equal(res.filePath, null);
    });
  });

  describe('shell.openExternal', () => {
    it('should route external URLs to __postbirdRpc.openExternal', async () => {
      let openedUrl = '';
      (window as any).__postbirdRpc = {
        openExternal: async (params: { url: string }) => {
          openedUrl = params.url;
          return { success: true };
        },
      };

      remote.shell.openExternal('https://github.com/Paxa/postbird');
      assert.equal(openedUrl, 'https://github.com/Paxa/postbird');
    });
  });

  describe('fs.createWriteStream & fs.writeFileSync with RPC persistence', () => {
    it('should write chunks and invoke __postbirdRpc.writeFile on stream end', async () => {
      let writtenFile: any = null;
      (window as any).__postbirdRpc = {
        writeFile: async (params: any) => {
          writtenFile = params;
          return { success: true };
        },
      };

      const stream = fs.createWriteStream('/tmp/test_export.csv');
      stream.write('id,name\n');
      stream.write('1,alice\n');

      await new Promise<void>((resolve) => {
        stream.end('2,bob\n', () => resolve());
      });

      assert(writtenFile !== null, 'writeFile RPC must be called when stream ends');
      assert.equal(writtenFile.filePath, '/tmp/test_export.csv');
      assert.equal(writtenFile.content, 'id,name\n1,alice\n2,bob\n');
      assert.equal(fs.readFileSync('/tmp/test_export.csv'), 'id,name\n1,alice\n2,bob\n');
    });

    it('should persist synchronously written files to RPC and local cache', () => {
      let writtenFile: any = null;
      (window as any).__postbirdRpc = {
        writeFile: async (params: any) => {
          writtenFile = params;
          return { success: true };
        },
      };

      fs.writeFileSync('/tmp/test_sync.sql', 'SELECT 1;');
      assert.equal(fs.readFileSync('/tmp/test_sync.sql'), 'SELECT 1;');
      assert.equal(fs.existsSync('/tmp/test_sync.sql'), true);
      assert(writtenFile !== null, 'writeFile RPC should be triggered by writeFileSync');
      assert.equal(writtenFile.content, 'SELECT 1;');
    });
  });

  describe('HistoryWindow in-app modal', () => {
    it('should open modal dialog, register listener, and clean up on close', () => {
      let alertifyCalled = false;
      let alertifyClass = '';
      (window as any).alertify = {
        alert: (html: string, cb?: Function, cls?: string) => {
          alertifyCalled = true;
          alertifyClass = cls || '';
        },
        hide: () => {},
      };

      assert.equal(App.historyWin, null);

      const win = new (global as any).HistoryWindow();
      assert(alertifyCalled, 'alertify.alert should be invoked to display HistoryWindow modal');
      assert(alertifyClass.includes('history-dialog'), 'history-dialog CSS class should be passed');
      assert(App.historyWin !== null, 'App.historyWin should be populated');

      // Adding duplicate should not throw and focus existing
      new (global as any).HistoryWindow();

      // Triggering log event
      App.logEvents = App.logEvents || [];
      App.emit('log.message', { type: 'sql.success', time: Date.now(), args: [{ sql: 'SELECT 42;', time: 5 }] });

      // Closing should reset App.historyWin
      win.close();
      assert.equal(App.historyWin, null, 'Closing HistoryWindow should clear App.historyWin');
    });
  });

  describe('window.__postbirdMenuAction host menu dispatcher', () => {
    beforeEach(() => {
      (window as any).App = global.App;
      (window as any).HistoryWindow = (global as any).HistoryWindow;
    });

    // Import or define the dispatcher action handler
    const dispatchMenuAction = (action: string) => {
      const w = window as any;
      const app = w.App || (global as any).App;
      const currentInstance = app?.currentTab?.instance;

      switch (action) {
        case 'about-postbird': {
          const help = w.HelpScreen ? w.HelpScreen.open() : null;
          if (help) help.activatePage('about-postbird');
          break;
        }
        case 'postbird-help': {
          const help = w.HelpScreen ? w.HelpScreen.open() : null;
          if (help) help.activatePage('get-postgres');
          break;
        }
        case 'check-updates': {
          if (w.UpdatesController) {
            new w.UpdatesController().checkUpdates({ showLoading: true, showAlreadyLatest: true });
          }
          break;
        }
        case 'new-connection': {
          app?.activateLoginTab?.();
          break;
        }
        case 'import-sql': {
          if (w.ImportController) {
            new w.ImportController().doImport();
          }
          break;
        }
        case 'reconnect': {
          if (currentInstance?.connection) {
            currentInstance.reconnect();
          } else if (w.alertify) {
            w.alertify.alert('Current tab not connected');
          }
          break;
        }
        case 'close-tab': {
          if (app?.tabs?.length > 1) {
            app.closeCurrentTab();
          }
          break;
        }
        case 'show-clients': {
          if (currentInstance?.type === 'db_screen' && w.ServerController) {
            new w.ServerController().showConnectionList();
          }
          break;
        }
        case 'create-db': {
          if (currentInstance?.type === 'db_screen' && w.Dialog?.NewDatabase) {
            new w.Dialog.NewDatabase(currentInstance);
          }
          break;
        }
        case 'refresh-db': {
          if (currentInstance?.type === 'db_screen') {
            currentInstance.fetchTablesAndSchemas?.();
            currentInstance.fetchDbList?.();
          }
          break;
        }
        case 'rename-db': {
          if (currentInstance?.type === 'db_screen') {
            currentInstance.renameDatabaseDialog?.();
          }
          break;
        }
        case 'export-db': {
          if (currentInstance?.type === 'db_screen' && w.ExportController) {
            new w.ExportController().doExport();
          }
          break;
        }
        case 'drop-db': {
          if (currentInstance?.type === 'db_screen') {
            currentInstance.dropDatabaseDialog?.();
          }
          break;
        }
        case 'reload-table': {
          if (currentInstance?.type === 'db_screen') {
            const tab = currentInstance.currentTab;
            if (tab === 'content') {
              currentInstance.view?.contentPane?.reloadData?.();
            } else if (tab === 'query') {
              currentInstance.view?.queryPane?.runQuery?.();
            } else if (tab) {
              currentInstance.activateTab?.(tab, 'force');
            }
          }
          break;
        }
        case 'ai-settings': {
          if (w.Dialog?.AiSettings) {
            new w.Dialog.AiSettings();
          }
          break;
        }
        case 'toggle-ai': {
          if (currentInstance?.view?.queryPane?.toggleAiPanel) {
            currentInstance.view.queryPane.toggleAiPanel();
          }
          break;
        }
        case 'refresh-db-list': {
          if (currentInstance?.type === 'db_screen') {
            currentInstance.fetchDbList?.();
          }
          break;
        }
        case 'open-console': {
          if (w.HistoryWindow) {
            new w.HistoryWindow();
          }
          break;
        }
      }
    };

    it('should handle open-console by opening HistoryWindow modal', () => {
      let alertifyCalled = false;
      (window as any).alertify = {
        alert: () => { alertifyCalled = true; },
        hide: () => {},
      };

      dispatchMenuAction('open-console');
      assert(alertifyCalled, 'open-console action should trigger alertify for HistoryWindow');
      assert(App.historyWin !== null, 'App.historyWin should be instantiated');
    });

    it('should handle new-connection by invoking App.activateLoginTab', () => {
      let activateCalled = false;
      const orig = App.activateLoginTab;
      App.activateLoginTab = () => { activateCalled = true; };

      dispatchMenuAction('new-connection');
      assert(activateCalled, 'new-connection action must call App.activateLoginTab');
      App.activateLoginTab = orig;
    });

    it('should handle close-tab with multiple tabs open', () => {
      let closeCalled = false;
      const origClose = App.closeCurrentTab;
      const origTabs = App.tabs;
      App.tabs = [{}, {}];
      App.closeCurrentTab = () => { closeCalled = true; };

      dispatchMenuAction('close-tab');
      assert(closeCalled, 'close-tab action must call App.closeCurrentTab when multiple tabs exist');
      App.closeCurrentTab = origClose;
      App.tabs = origTabs;
    });

    it('should handle db-specific actions safely when db_screen is active', () => {
      let refreshed = false;
      let renamed = false;
      let dropped = false;
      const mockDbScreen = {
        type: 'db_screen',
        currentTab: 'query',
        fetchTablesAndSchemas: () => { refreshed = true; },
        fetchDbList: () => {},
        renameDatabaseDialog: () => { renamed = true; },
        dropDatabaseDialog: () => { dropped = true; },
        view: { queryPane: { runQuery: () => {} } },
      };

      const origTabs = App.tabs;
      const origActive = App.activeTab;
      App.tabs = [{ instance: mockDbScreen }];
      App.activeTab = 0;

      dispatchMenuAction('refresh-db');
      assert(refreshed, 'refresh-db action must trigger fetchTablesAndSchemas');

      dispatchMenuAction('rename-db');
      assert(renamed, 'rename-db action must trigger renameDatabaseDialog');

      dispatchMenuAction('drop-db');
      assert(dropped, 'drop-db action must trigger dropDatabaseDialog');

      App.tabs = origTabs;
      App.activeTab = origActive;
    });

    it('should handle ai-settings and toggle-ai menu actions', () => {
      let aiSettingsOpened = false;
      let aiToggled = false;
      const origDialog = (window as any).Dialog;
      (window as any).Dialog = {
        AiSettings: class {
          constructor() { aiSettingsOpened = true; }
        },
      };

      const mockDbScreen = {
        type: 'db_screen',
        view: { queryPane: { toggleAiPanel: () => { aiToggled = true; } } },
      };
      const origTabs = App.tabs;
      App.tabs = [{ instance: mockDbScreen }];
      App.activeTab = 0;

      dispatchMenuAction('ai-settings');
      assert(aiSettingsOpened, 'ai-settings action should open Dialog.AiSettings');

      dispatchMenuAction('toggle-ai');
      assert(aiToggled, 'toggle-ai action should invoke toggleAiPanel');

      (window as any).Dialog = origDialog;
      App.tabs = origTabs;
    });

    it('should correctly unpack action from ElectrobunEvent structure (e.data.action)', () => {
      // Simulates the native ElectrobunEvent emitted by ApplicationMenu.on('application-menu-clicked')
      const electrobunEvent = {
        name: 'application-menu-clicked',
        data: {
          id: 42,
          action: 'new-connection',
          data: undefined,
        },
      };

      const extractAction = (e: any) => e?.data?.action || e?.action;
      assert.equal(extractAction(electrobunEvent), 'new-connection', 'Must extract action from e.data.action in ElectrobunEvent');

      // Also support legacy or direct string/object fallback
      assert.equal(extractAction({ action: 'reconnect' }), 'reconnect', 'Must fallback to e.action when e.data is not present');
    });
  });

  describe('AI Discovery RPC bridge', () => {
    it('should forward discoverProviders to __postbirdRpc.discoverAiProviders when present in webview', async () => {
      const origRpc = (window as any).__postbirdRpc;
      try {
        let rpcCalledWith: any = null;
        (window as any).__postbirdRpc = {
          discoverAiProviders: async (params: any) => {
            rpcCalledWith = params;
            return [
              {
                id: 'agy',
                name: 'Antigravity CLI (agy)',
                status: 'ready',
                path: '/Users/pavel/.local/bin/agy',
                models: ['gemini-3.8-flash-medium'],
                defaultModel: 'gemini-3.8-flash-medium',
                source: 'local-cli'
              }
            ];
          }
        };

        const { discoverProviders } = require('../lib/local_ai/discovery');
        const providers = await discoverProviders();

        assert(rpcCalledWith !== null, 'Should have routed to __postbirdRpc.discoverAiProviders');
        assert.equal(providers.length, 1);
        assert.equal(providers[0].id, 'agy');
        assert.equal(providers[0].status, 'ready');
      } finally {
        (window as any).__postbirdRpc = origRpc;
      }
    });
  });

  describe('Query Tab Snippets UI', () => {
    it('should have Snippets and Save Snippet buttons removed from query_tab template', () => {
      const template = App.renderView('query_tab');
      const html = $u('<div>').append(template).html();

      assert.false(html.includes('>Snippets</button>'), 'Snippets button must not be rendered');
      assert.false(html.includes('>Save Snippet</button>'), 'Save Snippet button must not be rendered');
    });
  });

  describe('ChildProcessShim', () => {
    it('supports async iterator for stdout and emits data from RPC', async () => {
      const cpShim = require('../electrobun/shims/child_process');
      const origRpc = (window as any).__postbirdRpc;

      (window as any).__postbirdRpc = {
        spawnProcess: async (params: any) => {
          return {
            code: 0,
            stdout: JSON.stringify({ type: 'delta', content: 'SELECT 1;' }) + '\n',
            stderr: '',
          };
        },
      };

      try {
        const proc = cpShim.spawn('claude', ['-p', 'test']);
        const chunks: string[] = [];
        for await (const chunk of proc.stdout) {
          chunks.push(chunk.toString());
        }

        assert.equal(chunks.length, 1);
        assert(chunks[0].includes('SELECT 1;'));
      } finally {
        (window as any).__postbirdRpc = origRpc;
      }
    });

    it('streams incremental stdout chunks via __postbirdProcessChunk before RPC resolves', async () => {
      const cpShim = require('../electrobun/shims/child_process');
      const origRpc = (window as any).__postbirdRpc;

      (window as any).__postbirdRpc = {
        spawnProcess: async (params: any) => {
          assert(typeof params.streamId === 'string' && params.streamId.startsWith('proc_'));
          (window as any).__postbirdProcessChunk(params.streamId, 'stdout', 'chunk-1\n');
          await new Promise((r) => setTimeout(r, 10));
          (window as any).__postbirdProcessChunk(params.streamId, 'stdout', 'chunk-2\n');
          return { code: 0, stdout: '', stderr: '', streamed: true };
        },
      };

      try {
        const proc = cpShim.spawn('claude', ['-p', 'stream']);
        const chunks: string[] = [];
        for await (const chunk of proc.stdout) {
          chunks.push(chunk.toString());
        }

        assert.deepStrictEqual(chunks, ['chunk-1\n', 'chunk-2\n']);
      } finally {
        (window as any).__postbirdRpc = origRpc;
      }
    });
  });

  describe('ContextMenu event handling', () => {
    it('always calls preventDefault and stopPropagation on subsequent right-clicks', () => {
      const { attachContextMenu } = require('../lib/context_menu');
      const el = document.createElement('div');
      attachContextMenu(el, {
        'Test Action': () => {},
      });

      // First click
      let prevented1 = false;
      let stopped1 = false;
      const MouseEventClass = (window as any).MouseEvent || class {
        type: string;
        bubbles: boolean;
        cancelable: boolean;
        constructor(type: string, opts: any = {}) {
          this.type = type;
          this.bubbles = !!opts.bubbles;
          this.cancelable = !!opts.cancelable;
        }
      };
      const ev1 = new MouseEventClass('contextmenu', { bubbles: true, cancelable: true });
      ev1.preventDefault = () => { prevented1 = true; };
      ev1.stopPropagation = () => { stopped1 = true; };
      el.dispatchEvent(ev1);

      assert(prevented1, 'preventDefault must be called on first contextmenu event');
      assert(stopped1, 'stopPropagation must be called on first contextmenu event');

      // Second click (when menu is already cached)
      let prevented2 = false;
      let stopped2 = false;
      const ev2 = new MouseEventClass('contextmenu', { bubbles: true, cancelable: true });
      ev2.preventDefault = () => { prevented2 = true; };
      ev2.stopPropagation = () => { stopped2 = true; };
      el.dispatchEvent(ev2);

      assert(prevented2, 'preventDefault must be called on subsequent contextmenu events');
      assert(stopped2, 'stopPropagation must be called on subsequent contextmenu events');
    });

    it('shows custom menu even when right-clicking on selected text', () => {
      const { attachContextMenu } = require('../lib/context_menu');
      const container = document.createElement('div');
      const textNode = document.createTextNode('Sample selected text');
      container.appendChild(textNode);
      document.body.appendChild(container);

      attachContextMenu(container, {
        'Custom Row Action': () => {},
      });

      // Mock text selection over textNode
      const mockRange = {
        intersectsNode: (node: Node) => node === container || node === textNode,
      };
      const origGetSelection = window.getSelection;
      (window as any).getSelection = () => ({
        isCollapsed: false,
        rangeCount: 1,
        toString: () => 'Sample selected text',
        getRangeAt: () => mockRange,
      });

      try {
        const MouseEventClass = (window as any).MouseEvent || class {
          type: string;
          bubbles: boolean;
          cancelable: boolean;
          button: number;
          constructor(type: string, opts: any = {}) {
            this.type = type;
            this.bubbles = !!opts.bubbles;
            this.cancelable = !!opts.cancelable;
            this.button = opts.button ?? 0;
          }
        };

        let mousedownPrevented = false;
        const mdEv = new MouseEventClass('mousedown', { bubbles: true, cancelable: true, button: 2 });
        mdEv.preventDefault = () => { mousedownPrevented = true; };
        Object.defineProperty(mdEv, 'target', { value: textNode });
        container.dispatchEvent(mdEv);
        assert.equal(mousedownPrevented, true, 'mousedown button 2 should call preventDefault to prevent WebKit word auto-selection');

        let prevented = false;
        let stopped = false;
        const ev = new MouseEventClass('contextmenu', { bubbles: true, cancelable: true });
        ev.preventDefault = () => { prevented = true; };
        ev.stopPropagation = () => { stopped = true; };
        Object.defineProperty(ev, 'target', { value: textNode });

        container.dispatchEvent(ev);

        assert.equal(prevented, true, 'preventDefault should be called to show custom context menu');
        assert.equal(stopped, true, 'stopPropagation should be called to show custom context menu');
      } finally {
        (window as any).getSelection = origGetSelection;
        const popup = document.getElementById('postbird-context-menu-popup');
        if (popup) popup.remove();
        container.remove();
      }
    });

    it('adapts context menu colors to light mode and dark mode', () => {
      const { Menu, MenuItem } = remote;
      const menu = new Menu();
      menu.append(new MenuItem({ label: 'Item 1' }));

      // 1. Light mode test
      document.body.classList.remove('dark-mode');
      menu.popup();
      const lightPopup = document.getElementById('postbird-context-menu-popup');
      assert(lightPopup, 'Context menu popup element should exist in DOM');
      assert(
        lightPopup!.style.backgroundColor.includes('255, 255, 255') || lightPopup!.style.color === 'rgb(28, 28, 30)',
        'Light mode popup should have light background and dark text'
      );
      lightPopup!.remove();

      // 2. Dark mode test
      document.body.classList.add('dark-mode');
      menu.popup();
      const darkPopup = document.getElementById('postbird-context-menu-popup');
      assert(darkPopup, 'Context menu popup element should exist in DOM');
      assert(
        darkPopup!.style.backgroundColor.includes('44, 44, 46') || darkPopup!.style.color === 'rgb(242, 242, 247)',
        'Dark mode popup should have dark background and light text'
      );
      darkPopup!.remove();
      document.body.classList.remove('dark-mode');
    });

    it('routes context menu to __postbirdRpc.showContextMenu and invokes clicked action', async () => {
      const { attachContextMenu } = require('../lib/context_menu');
      const el = document.createElement('div');
      let rpcItems: any[] = [];
      let clicked = false;

      const prevRpc = (window as any).__postbirdRpc;
      (window as any).__postbirdRpc = {
        showContextMenu: async ({ items }: { items: any[] }) => {
          rpcItems = items;
          return { success: true };
        },
      };

      try {
        attachContextMenu(el, {
          'Copy JSON': () => { clicked = true; },
          sep1: 'separator',
          'Disabled Item': () => {},
        }, {
          onShow: (_ev, menu) => {
            menu.items[2].enabled = false;
          },
        });

        const ev = new ((window as any).MouseEvent || Event)('contextmenu', { bubbles: true, cancelable: true });
        el.dispatchEvent(ev);
        await new Promise((r) => setTimeout(r, 0));

        assert.equal(rpcItems.length, 3);
        assert.equal(rpcItems[0].label, 'Copy JSON');
        assert.equal(rpcItems[0].enabled, true);
        assert.equal(rpcItems[1].type, 'separator');
        assert.equal(rpcItems[2].enabled, false);
        assert(typeof rpcItems[0].action === 'string' && rpcItems[0].action.startsWith('ctx_'));

        (window as any).__postbirdContextMenuAction(rpcItems[0].action);
        assert.equal(clicked, true);
      } finally {
        (window as any).__postbirdRpc = prevRpc;
      }
    });

    it('falls back to DOM context menu when showContextMenu returns fallback: true and avoids stacking listeners', async () => {
      const { attachContextMenu } = require('../lib/context_menu');
      const el = document.createElement('div');
      let rpcCallCount = 0;

      const prevRpc = (window as any).__postbirdRpc;
      (window as any).__postbirdRpc = {
        showContextMenu: async () => {
          rpcCallCount++;
          return { success: false, fallback: true };
        },
      };

      try {
        // Attach twice to the same element
        attachContextMenu(el, { 'Action 1': () => {} });
        attachContextMenu(el, { 'Action 2': () => {} });

        const ev = new ((window as any).MouseEvent || Event)('contextmenu', { bubbles: true, cancelable: true });
        el.dispatchEvent(ev);
        await new Promise((r) => setTimeout(r, 10));

        assert.equal(rpcCallCount, 1, 'Re-attaching context menu should not stack listeners');
        const popup = document.getElementById('postbird-context-menu-popup');
        assert(popup, 'DOM fallback popup should render when fallback: true');
        popup?.remove();
      } finally {
        (window as any).__postbirdRpc = prevRpc;
      }
    });
  });

  describe('Database Connection Pool Lifecycle & Disconnect', () => {
    it('Pool.end() in electrobun/shims/pg.js invokes window.__postbirdRpc.disconnect', async () => {
      const pgShim = require('../electrobun/shims/pg');
      let disconnectedConfig: any = null;

      (window as any).__postbirdRpc = {
        disconnect: async (config: any) => {
          disconnectedConfig = config;
          return { success: true };
        },
      };

      const testConfig = {
        user: 'testuser',
        host: '127.0.0.1',
        port: 5432,
        database: 'template1',
        ssl: false,
      };

      const pool = new pgShim.Pool(testConfig);
      assert.strictEqual(pool.ended, false);

      let callbackCalled = false;
      await pool.end(() => {
        callbackCalled = true;
      });

      assert.strictEqual(pool.ended, true);
      assert.strictEqual(callbackCalled, true);
      assert.deepStrictEqual(disconnectedConfig, testConfig);
    });

    it('db_pool.ts getPoolKey formats keys consistently and disconnectPool terminates pools', async () => {
      const { getPoolKey, getPool, disconnectPool, getActivePoolKeys } = require('../electrobun/host/db_pool');

      const configA = {
        user: 'buy_monitor',
        host: '127.0.0.1',
        port: 57002,
        database: 'template1',
        ssl: false,
      };

      const configB = {
        user: 'buy_monitor',
        host: '127.0.0.1',
        port: 57002,
        database: 'buy_monitor_production',
        ssl: false,
      };

      const keyA = getPoolKey(configA);
      const keyB = getPoolKey(configB);

      assert.strictEqual(keyA, 'buy_monitor@127.0.0.1:57002/template1?ssl=false&read_only=false');
      assert.strictEqual(keyB, 'buy_monitor@127.0.0.1:57002/buy_monitor_production?ssl=false&read_only=false');

      // Create pool A
      const poolA = getPool(configA);
      assert(getActivePoolKeys().includes(keyA), 'Pool A should be active in pools map');
      assert.strictEqual(poolA.config.max, 1, 'template1 pool should be capped at max: 1');

      // Create pool B (simulating switchDb)
      const poolB = getPool(configB);
      assert(getActivePoolKeys().includes(keyB), 'Pool B should be active in pools map');
      assert.strictEqual(poolB.config.max, 3, 'default pool should use max: 3');

      // Disconnect pool A (old database)
      await disconnectPool(configA);
      assert(!getActivePoolKeys().includes(keyA), 'Pool A should be removed after disconnectPool');
      assert(getActivePoolKeys().includes(keyB), 'Pool B should remain active');

      // Clean up pool B
      await disconnectPool(configB);
      assert(!getActivePoolKeys().includes(keyB), 'Pool B should be removed after disconnectPool');
    });

    it('Client.query and Pool.query in electrobun/shims/pg.js forward parameterized values and 3-arg callbacks', async () => {
      const pgShim = require('../electrobun/shims/pg');
      const captured: any[] = [];
      const prevRpc = (window as any).__postbirdRpc;
      (window as any).__postbirdRpc = {
        query: async (sql: string, _config: any, queryOptions: any) => {
          captured.push({ sql, queryOptions });
          return { rows: [], fields: [], rowCount: 0, command: 'SELECT' };
        },
      };

      try {
        const client = new pgShim.Client({ host: 'localhost' });
        let clientCbCalled = false;
        await client.query('SELECT $1::int', [42], () => { clientCbCalled = true; });
        assert.strictEqual(clientCbCalled, true);

        const pool = new pgShim.Pool({ host: 'localhost' });
        await pool.query({ text: 'SELECT $1::text', rowMode: 'array' }, ['hello']);

        assert.strictEqual(captured.length, 2);
        assert.deepStrictEqual(captured[0].queryOptions.values, [42]);
        assert.deepStrictEqual(captured[1].queryOptions.values, ['hello']);
        assert.strictEqual(captured[1].queryOptions.rowMode, 'array');
      } finally {
        (window as any).__postbirdRpc = prevRpc;
      }
    });
  });

  describe('Security & Sanitization', () => {
    it('Query.formatMarkdownText sanitizes XSS payloads while keeping safe markdown', () => {
      const Query = require('../app/views/panes/query');
      const proto = Query.prototype;
      const dirty = 'Hello **world** <img src=x onerror="alert(1)"><script>evil()</script>[click](javascript:alert(2)) [docs](https://postgresql.org)';
      const clean = proto.formatMarkdownText(dirty);

      assert(!clean.includes('<script'), 'script tags must be stripped');
      assert(!clean.includes('onerror'), 'inline event handlers must be stripped');
      assert(!clean.includes('javascript:'), 'javascript: URLs must be stripped');
      assert(clean.includes('<strong>world</strong>'), 'safe markdown formatting must be preserved');
      assert(clean.includes('https://postgresql.org'), 'safe https links must be preserved');
    });

    it('Query pane has removed dead snippet methods', () => {
      const Query = require('../app/views/panes/query');
      assert.strictEqual(typeof Query.prototype.openSnippets, 'undefined');
      assert.strictEqual(typeof Query.prototype.saveSnippet, 'undefined');
    });

    it('remote.app.getVersion() matches package.json version for About Postbird and update checks', () => {
      const pkg = require('../package.json');
      assert.strictEqual(remote.app.getVersion(), pkg.version);
    });
  });

  describe('Electrobun Auto-Updater & GitHub Releases Integration', () => {
    it('checkForUpdates uses Electrobun native Updater on stable channel and enriches release info', async () => {
      const { checkForUpdates } = require('../electrobun/host/updater');
      const mockUpdater = {
        getLocalInfo: async () => ({
          version: '0.9.1',
          hash: 'abc1234',
          baseUrl: 'https://github.com/Paxa/postbird/releases/latest/download',
          channel: 'stable',
          name: 'Postbird',
          identifier: 'org.paxa.postbird',
        }),
        checkForUpdate: async () => ({
          version: '0.9.2',
          hash: 'def5678',
          updateAvailable: true,
          updateReady: false,
          error: '',
        }),
        downloadUpdate: async () => {},
        applyUpdate: async () => {},
        updateInfo: () => ({
          version: '0.9.2',
          hash: 'def5678',
          updateAvailable: true,
          updateReady: false,
          error: '',
        }),
      };

      const mockFetch: any = async () => ({
        ok: true,
        json: async () => [
          {
            tag_name: 'v0.9.2',
            prerelease: false,
            draft: false,
            published_at: '2026-11-16T12:00:00Z',
            html_url: 'https://github.com/Paxa/postbird/releases/tag/v0.9.2',
          },
        ],
      });

      const res = await checkForUpdates({ updater: mockUpdater, fetchFn: mockFetch });
      assert.strictEqual(res.currentVersion, '0.9.1');
      assert.strictEqual(res.latestVersion, '0.9.2');
      assert.strictEqual(res.updateAvailable, true);
      assert.strictEqual(res.canAutoUpdate, true);
      assert.strictEqual(res.publishedAt, '2026-11-16T12:00:00Z');
      assert.strictEqual(res.releasesPage, 'https://github.com/Paxa/postbird/releases/tag/v0.9.2');
    });

    it('menu template hides Check For Updates only when asked to and setupApplicationMenu dispatches actions', async () => {
      const { buildMenuTemplate, setupApplicationMenu } = require('../electrobun/host/menu');
      const actions = (tpl: any[]) => tpl[0].submenu.map((i: any) => i.action).filter(Boolean);
      assert.ok(actions(buildMenuTemplate()).includes('check-updates'));
      assert.ok(actions(buildMenuTemplate({ checkForUpdates: true })).includes('check-updates'));
      const hidden = actions(buildMenuTemplate({ checkForUpdates: false }));
      assert.ok(!hidden.includes('check-updates'));
      assert.ok(hidden.includes('about-postbird') && hidden.includes('quit-app'));

      let installedMenu: any[] = [];
      let clickHandler: ((e: any) => Promise<void>) | null = null;
      let quitCalled = false;
      const openedUrls: string[] = [];
      const forwardedActions: string[] = [];

      setupApplicationMenu(
        async () => { quitCalled = true; },
        (action: string) => { forwardedActions.push(action); },
        {
          checkForUpdates: false,
          applicationMenu: {
            setApplicationMenu: (m: any[]) => { installedMenu = m; },
            on: (_ev: string, h: any) => { clickHandler = h; },
          },
          utils: {
            openExternal: (url: string) => { openedUrls.push(url); },
          },
        }
      );

      assert.ok(!actions(installedMenu).includes('check-updates'));
      assert.ok(clickHandler !== null);
      await clickHandler!({ data: { action: 'open-github' } });
      await clickHandler!({ action: 'about-postbird' });
      await clickHandler!({ action: 'quit-app' });
      assert.deepStrictEqual(openedUrls, ['https://github.com/Paxa/postbird']);
      assert.deepStrictEqual(forwardedActions, ['about-postbird']);
      assert.strictEqual(quitCalled, true);
    });

    it('checkForUpdates reports App Store management without touching the network', async () => {
      const { checkForUpdates, installUpdate } = require('../electrobun/host/updater');
      const makeUpdater = (info: any) => {
        const calls: string[] = [];
        return {
          calls,
          getLocalInfo: async () => ({ version: '0.9.2', hash: 'h', name: 'Postbird', ...info }),
          checkForUpdate: async () => { calls.push('check'); return { version: '9.9.9', hash: 'x', updateAvailable: true, updateReady: false, error: '' }; },
          downloadUpdate: async () => { calls.push('download'); },
          applyUpdate: async () => { calls.push('apply'); },
          updateInfo: () => ({ version: '', hash: '', updateAvailable: false, updateReady: false, error: '' }),
        };
      };
      const failFetch: any = async () => { throw new Error('network must not be touched'); };

      const storeUpdater = makeUpdater({ channel: 'stable', baseUrl: '', identifier: 'com.postbird.PostbirdApp' });
      const res = await checkForUpdates({ updater: storeUpdater, fetchFn: failFetch });
      assert.strictEqual(res.managedByStore, true);
      assert.strictEqual(res.updateAvailable, false);
      assert.strictEqual(res.canAutoUpdate, false);
      assert.strictEqual(res.currentVersion, '0.9.2');
      const inst = await installUpdate({ updater: storeUpdater });
      assert.strictEqual(inst.success, false);
      assert.deepStrictEqual(storeUpdater.calls, []);

      const dev = makeUpdater({ channel: 'dev', baseUrl: '', identifier: 'org.paxa.postbird' });
      const okFetch: any = async () => ({ ok: true, json: async () => [] });
      const devRes = await checkForUpdates({ updater: dev, fetchFn: okFetch });
      assert.notStrictEqual(devRes.managedByStore, true);
    });

    it('checkForUpdates falls back to GitHub Releases API when in dev channel or update.json is unavailable', async () => {
      const { checkForUpdates } = require('../electrobun/host/updater');
      const mockFetch: any = async () => ({
        ok: true,
        json: async () => [
          {
            tag_name: 'v0.9.3',
            prerelease: false,
            draft: false,
            published_at: '2026-11-17T10:00:00Z',
            html_url: 'https://github.com/Paxa/postbird/releases/tag/v0.9.3',
          },
        ],
      });

      const res = await checkForUpdates({ currentVersion: '0.9.1', fetchFn: mockFetch });
      assert.strictEqual(res.currentVersion, '0.9.1');
      assert.strictEqual(res.latestVersion, 'v0.9.3');
      assert.strictEqual(res.updateAvailable, true);
      assert.strictEqual(res.canAutoUpdate, false);
      assert.strictEqual(res.releasesPage, 'https://github.com/Paxa/postbird/releases/tag/v0.9.3');
    });

    it('installUpdate downloads update, runs onBeforeApply cleanup, and applies update', async () => {
      const { installUpdate } = require('../electrobun/host/updater');
      const steps: string[] = [];
      let ready = false;

      const mockUpdater = {
        getLocalInfo: async () => ({
          version: '0.9.1',
          hash: 'abc1234',
          baseUrl: 'https://github.com/Paxa/postbird/releases/latest/download',
          channel: 'stable',
          name: 'Postbird',
          identifier: 'org.paxa.postbird',
        }),
        checkForUpdate: async () => ({
          version: '0.9.2',
          hash: 'def5678',
          updateAvailable: true,
          updateReady: false,
          error: '',
        }),
        downloadUpdate: async () => {
          steps.push('download');
          ready = true;
        },
        applyUpdate: async () => {
          steps.push('apply');
        },
        updateInfo: () => ({
          version: '0.9.2',
          hash: 'def5678',
          updateAvailable: true,
          updateReady: ready,
          error: '',
        }),
      };

      const res = await installUpdate({
        updater: mockUpdater,
        onBeforeApply: async () => {
          steps.push('beforeApply');
        },
      });

      assert.strictEqual(res.success, true);
      assert.strictEqual(res.applied, true);
      assert.deepStrictEqual(steps, ['download', 'beforeApply', 'apply']);
    });

    it('UpdatesController routes checkUpdates and installUpdate through window.__postbirdRpc', async () => {
      const UpdatesController = require('../app/controllers/updates_controller');
      let installCalled = false;
      let confirmPrompt = '';

      (window as any).__postbirdRpc = {
        checkForUpdates: async () => ({
          currentVersion: '0.9.1',
          latestVersion: '0.9.2',
          publishedAt: '2026-11-16T12:00:00Z',
          updateAvailable: true,
          updateReady: false,
          canAutoUpdate: true,
          releasesPage: 'https://github.com/Paxa/postbird/releases',
        }),
        installUpdate: async () => {
          installCalled = true;
          return { success: true, applied: true };
        },
      };

      const prevAlertify = (window as any).alertify;
      (window as any).alertify = {
        labels: { ok: 'OK', cancel: 'Cancel' },
        confirm: async (msg: string, cb: (ans: boolean) => any) => {
          confirmPrompt = msg;
          await cb(true);
        },
        alert: () => {},
      };

      try {
        const controller = new UpdatesController();
        await controller.checkUpdates({ showLoading: true, showAlreadyLatest: true });
        assert(confirmPrompt.includes('macos-alert-title'), 'confirm dialog should use macOS alert title styling');
        assert(confirmPrompt.includes('macos-alert-detail'), 'confirm dialog should use macOS alert detail styling');
        assert(confirmPrompt.includes('0.9.2'), 'confirm dialog should include new version');
        assert(confirmPrompt.includes('0.9.1'), 'confirm dialog should include current version');
        assert.strictEqual(installCalled, true);
      } finally {
        (window as any).alertify = prevAlertify;
      }
    });

    it('UpdatesController shows App Store message only when showAlreadyLatest is true for managedByStore builds', async () => {
      const UpdatesController = require('../app/controllers/updates_controller');
      const alerts: string[] = [];

      (window as any).__postbirdRpc = {
        checkForUpdates: async () => ({
          currentVersion: '0.9.2',
          latestVersion: '0.9.2',
          updateAvailable: false,
          updateReady: false,
          canAutoUpdate: false,
          managedByStore: true,
          releasesPage: 'https://github.com/Paxa/postbird/releases',
        }),
      };

      const prevAlertify = (window as any).alertify;
      (window as any).alertify = {
        labels: { ok: 'OK', cancel: 'Cancel' },
        confirm: async () => {},
        alert: (msg: string) => { alerts.push(msg); },
      };

      try {
        const controller = new UpdatesController();
        await controller.checkUpdates({ showAlreadyLatest: false });
        assert.strictEqual(alerts.length, 0);

        await controller.checkUpdates({ showAlreadyLatest: true });
        assert.strictEqual(alerts.length, 1);
        assert.ok(alerts[0].includes('Updates for Postbird are managed by the App Store.'));
      } finally {
        (window as any).alertify = prevAlertify;
      }
    });

    it('downloadUpdate and applyUpdate split host flow and formatUpdateStatusEntry work cleanly', async () => {
      const {
        downloadUpdate,
        applyUpdate,
        formatUpdateStatusEntry,
        checkForUpdates,
      } = require('../electrobun/host/updater');

      const formatted = formatUpdateStatusEntry({
        status: 'download-progress',
        message: 'Downloading...',
        details: { progress: 42, bytesDownloaded: 4200, totalBytes: 10000 },
      });
      assert.deepStrictEqual(formatted, {
        status: 'download-progress',
        message: 'Downloading...',
        progress: 42,
        bytesDownloaded: 4200,
        totalBytes: 10000,
        errorMessage: undefined,
      });

      const steps: string[] = [];
      const mockUpdater = {
        getLocalInfo: async () => ({
          version: '0.9.3',
          hash: 'abc',
          baseUrl: 'https://example.com',
          channel: 'stable',
          name: 'Postbird',
          identifier: 'org.paxa.postbird',
        }),
        checkForUpdate: async () => ({ version: '0.9.4', hash: 'def', updateAvailable: true, updateReady: false, error: '' }),
        downloadUpdate: async () => { steps.push('download'); },
        applyUpdate: async () => { steps.push('apply'); },
        updateInfo: () => ({ version: '0.9.4', hash: 'def', updateAvailable: true, updateReady: true, error: '' }),
      };

      const dlRes = await downloadUpdate({ updater: mockUpdater });
      assert.strictEqual(dlRes.success, true);
      assert.strictEqual(dlRes.updateReady, true);
      assert.deepStrictEqual(steps, ['download']);

      const applyRes = await applyUpdate({
        updater: mockUpdater,
        onBeforeApply: async () => { steps.push('beforeApply'); },
      });
      assert.strictEqual(applyRes.success, true);
      assert.strictEqual(applyRes.applied, true);
      assert.deepStrictEqual(steps, ['download', 'beforeApply', 'apply']);

      const mockCheck = await checkForUpdates({ currentVersion: '0.9.3', mockUpdate: true });
      assert.strictEqual(mockCheck.updateAvailable, true);
      assert.strictEqual(mockCheck.canAutoUpdate, true);
      assert.strictEqual(mockCheck.latestVersion, '9.9.9-mock');
    });

    it('UpdatesController shows progress modal, supports Run in Background, re-opens on Check for Updates, and holds ready state when hidden', async () => {
      const UpdatesController = require('../app/controllers/updates_controller');
      UpdatesController.resetState();

      let checkCalls = 0;
      let applyCalls = 0;
      let statusCb: ((payload: any) => void) | null = null;
      let resolveDownload!: (res: any) => void;

      (window as any).__postbirdRpc = {
        checkForUpdates: async () => {
          checkCalls++;
          return {
            currentVersion: '0.9.3',
            latestVersion: '0.9.4',
            publishedAt: '2026-12-12T12:00:00Z',
            updateAvailable: true,
            updateReady: false,
            canAutoUpdate: true,
            releasesPage: 'https://github.com/Paxa/postbird/releases',
          };
        },
        downloadUpdate: () => new Promise((resolve) => { resolveDownload = resolve; }),
        applyUpdate: async () => {
          applyCalls++;
          return { success: true, applied: true };
        },
        onUpdateStatus: (cb: (payload: any) => void) => {
          statusCb = cb;
          return () => { statusCb = null; };
        },
      };

      const prevAlertify = (window as any).alertify;
      let confirmPromise: Promise<any> | null = null;
      (window as any).alertify = {
        labels: { ok: 'OK', cancel: 'Cancel' },
        confirm: (_msg: string, cb: (ans: boolean) => any) => {
          confirmPromise = Promise.resolve(cb(true));
        },
        alert: () => {},
      };

      try {
        const controller = new UpdatesController();
        await controller.checkUpdates({ showLoading: false, showAlreadyLatest: true });
        assert.strictEqual(checkCalls, 1);

        // Modal should be visible in downloading phase
        const modal = document.querySelector('[data-update-progress-modal="true"]') as HTMLElement;
        assert.ok(modal, 'update progress modal should be rendered');
        assert.strictEqual(modal.getAttribute('data-phase'), 'downloading');
        assert.strictEqual(modal.getAttribute('data-hidden'), 'false');

        // Emit progress event and verify Run in Background button node is preserved across ticks
        assert.ok(statusCb, 'should subscribe to updateStatus');
        const bgBtnBefore = modal.querySelector('[data-action="background"]') as HTMLButtonElement;
        assert.ok(bgBtnBefore, 'Run in Background button should exist');
        statusCb!({
          status: 'download-progress',
          message: 'Downloading update...',
          progress: 55,
          bytesDownloaded: 26 * 1024 * 1024,
          totalBytes: 48 * 1024 * 1024,
        });
        const fill = modal.querySelector('[data-role="fill"]') as HTMLElement;
        const meta = modal.querySelector('[data-role="meta"]') as HTMLElement;
        assert.strictEqual(fill.style.width, '55%');
        assert.ok(meta.textContent?.includes('55%'));

        // Click "Run in Background" (same DOM element, not recreated)
        const bgBtn = modal.querySelector('[data-action="background"]') as HTMLButtonElement;
        assert.strictEqual(bgBtn, bgBtnBefore, 'button element should not be recreated on progress tick');
        bgBtn.click();
        assert.strictEqual(modal.getAttribute('data-hidden'), 'true');
        assert.strictEqual(modal.style.display, 'none');

        // Clicking Check for Updates while downloading brings back the modal without calling RPC checkForUpdates again
        const controller2 = new UpdatesController();
        await controller2.checkUpdates({ showLoading: true, showAlreadyLatest: true });
        assert.strictEqual(checkCalls, 1, 'should not start a second update check');
        assert.strictEqual(modal.getAttribute('data-hidden'), 'false');
        assert.strictEqual(modal.style.display, 'block');

        // Hide again before download finishes -> should re-appear in ready state instead of auto-restarting
        (modal.querySelector('[data-action="background"]') as HTMLButtonElement).click();
        resolveDownload({ success: true, updateReady: true });
        await confirmPromise;

        assert.strictEqual(applyCalls, 0, 'should not auto-apply while hidden in background');
        assert.strictEqual(modal.getAttribute('data-phase'), 'ready');
        assert.strictEqual(modal.getAttribute('data-hidden'), 'false', 'modal should re-appear when background download completes');
        assert.strictEqual(modal.style.display, 'block');

        // Clicking "Later" hides it, and Check for Updates brings it back
        (modal.querySelector('[data-action="later"]') as HTMLButtonElement).click();
        assert.strictEqual(modal.getAttribute('data-hidden'), 'true');
        await new UpdatesController().checkUpdates({ showLoading: true, showAlreadyLatest: true });
        assert.strictEqual(modal.getAttribute('data-hidden'), 'false');
        const applyBtn = modal.querySelector('[data-action="apply"]') as HTMLButtonElement;
        assert.ok(applyBtn, 'Restart & Install button should exist in ready state');
        applyBtn.click();
        await new Promise((r) => setTimeout(r, 10));
        assert.strictEqual(applyCalls, 1, 'clicking Restart & Install should call applyUpdate');
      } finally {
        UpdatesController.resetState();
        (window as any).alertify = prevAlertify;
      }
    });
  });

  describe('Mac App Store Entitlements, Mach-O Patchers & Screenshot Tour', () => {
    it('Postbird.entitlements enables sandbox and network.client without network.server', () => {
      const nodeFs = require('fs');
      const path = require('path');
      const ent = nodeFs.readFileSync(
        path.join(__dirname, '..', 'build_files', 'appstore', 'Postbird.entitlements'),
        'utf8'
      );
      assert.ok(ent.includes('<key>com.apple.security.app-sandbox</key>'));
      assert.ok(ent.includes('<key>com.apple.security.network.client</key>'));
      assert.ok(!ent.includes('com.apple.security.network.server'), 'network.server entitlement must not be present');
    });

    it('addCocoaLoadCommand adds LC_LOAD_DYLIB for Cocoa.framework and is idempotent', () => {
      const { addCocoaLoadCommand } = require('../scripts/appstore/add_cocoa_load_command');
      const buf = Buffer.alloc(1024, 0);
      const view = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);

      const headerSize = 32;
      const segCmdSize = 72 + 80; // LC_SEGMENT_64 + 1 section_64
      view.setUint32(0, 0xfeedfacf, true); // MH_MAGIC_64
      view.setUint32(4, 0x0100000c, true); // CPU_TYPE_ARM64
      view.setUint32(16, 1, true); // ncmds = 1
      view.setUint32(20, segCmdSize, true); // sizeofcmds

      view.setUint32(headerSize, 0x19, true); // LC_SEGMENT_64
      view.setUint32(headerSize + 4, segCmdSize, true);
      view.setUint32(headerSize + 64, 1, true); // nsects = 1
      view.setUint32(headerSize + 72 + 48, 512, true); // section offset = 512

      const first = addCocoaLoadCommand(buf);
      assert.strictEqual(first.added, true);
      assert.ok(first.cmdsize > 0);
      assert.strictEqual(view.getUint32(16, true), 2);
      assert.strictEqual(view.getUint32(20, true), segCmdSize + first.cmdsize);
      assert.ok(buf.toString('latin1').includes('/System/Library/Frameworks/Cocoa.framework/Versions/A/Cocoa'));

      const second = addCocoaLoadCommand(buf);
      assert.strictEqual(second.added, false);
      assert.strictEqual(view.getUint32(16, true), 2);
    });

    it('patchBunIcuBuffer renames ICU imports in-place across LC_SYMTAB and LC_DYLD_CHAINED_FIXUPS', () => {
      const { patchBunIcuBuffer, OLD_DYLIB } = require('../scripts/appstore/patch_bun_icu');
      const buf = Buffer.alloc(1024, 0);
      const view = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);

      const headerSize = 32;
      const dylibNameBytes = Buffer.from(OLD_DYLIB + '\0', 'latin1');
      const dylibCmdSize = Math.ceil((24 + dylibNameBytes.length) / 8) * 8;
      const symtabCmdSize = 24;
      const fixupsCmdSize = 16;
      const sizeofcmds = dylibCmdSize + symtabCmdSize + fixupsCmdSize;

      view.setUint32(0, 0xfeedfacf, true); // MH_MAGIC_64
      view.setUint32(4, 0x0100000c, true); // CPU_TYPE_ARM64
      view.setUint32(16, 3, true); // ncmds = 3
      view.setUint32(20, sizeofcmds, true);

      // 1) LC_LOAD_DYLIB (ordinal 1)
      let off = headerSize;
      view.setUint32(off, 0xc, true);
      view.setUint32(off + 4, dylibCmdSize, true);
      view.setUint32(off + 8, 24, true);
      dylibNameBytes.copy(buf, off + 24);
      off += dylibCmdSize;

      // Layout regions for symtab and chained fixups
      const symoff = 256;
      const stroff = 320;
      const fixupsOff = 512;

      // Write symtab strings: "\0_ubrk_clone\0_ucal_clear\0"
      const strTable = Buffer.from('\0_ubrk_clone\0_ucal_clear\0', 'latin1');
      strTable.copy(buf, stroff);

      // Write 2 nlist_64 entries (16 bytes each) bound to ordinal 1
      for (const [idx, strx] of [[0, 1], [1, 13]] as const) {
        const e = symoff + idx * 16;
        view.setUint32(e, strx, true);
        buf[e + 4] = 0x01; // N_EXT, undefined
        view.setUint16(e + 6, 1 << 8, true); // library ordinal = 1
      }

      // 2) LC_SYMTAB
      view.setUint32(off, 0x2, true);
      view.setUint32(off + 4, symtabCmdSize, true);
      view.setUint32(off + 8, symoff, true);
      view.setUint32(off + 12, 2, true); // nsyms = 2
      view.setUint32(off + 16, stroff, true);
      view.setUint32(off + 20, strTable.length, true);
      off += symtabCmdSize;

      // Write chained fixups header + imports (format 1) + symbol pool
      const importsOffset = 28;
      const symbolsOffset = 40;
      view.setUint32(fixupsOff + 8, importsOffset, true);
      view.setUint32(fixupsOff + 12, symbolsOffset, true);
      view.setUint32(fixupsOff + 16, 2, true); // importsCount = 2
      view.setUint32(fixupsOff + 20, 1, true); // importsFormat = 1 (4-byte entries)
      strTable.copy(buf, fixupsOff + symbolsOffset);
      view.setUint32(fixupsOff + importsOffset, (1 << 9) | 1, true);
      view.setUint32(fixupsOff + importsOffset + 4, (13 << 9) | 1, true);

      // 3) LC_DYLD_CHAINED_FIXUPS
      view.setUint32(off, 0x80000034, true);
      view.setUint32(off + 4, fixupsCmdSize, true);
      view.setUint32(off + 8, fixupsOff, true);
      view.setUint32(off + 12, 128, true);

      const res = patchBunIcuBuffer(buf);
      assert.strictEqual(res.symbolCount, 2);
      assert.strictEqual(res.occurrences, 4);
      const patchedStr = res.buf.toString('latin1');
      assert.ok(patchedStr.includes('_pbrk_clone'));
      assert.ok(patchedStr.includes('_pcal_clear'));
      assert.ok(!patchedStr.includes('_ubrk_clone'));
      assert.ok(!patchedStr.includes('_ucal_clear'));
    });

    it('screenshot_tour module builds self-contained webview script', () => {
      const { buildWebviewTourScript } = require('../scripts/appstore/screenshot_tour');
      const script = buildWebviewTourScript({ demoDb: 'custom_demo', user: 'alice' });
      assert.ok(script.includes('"custom_demo"'));
      assert.ok(script.includes('"alice"'));
      assert.ok(script.includes('[screenshot] ready '));
    });
  });

  describe('Open URL (postgresql:// & postgres:// scheme handling)', () => {
    it('isPostgresUrl validates postgres:// and postgresql:// URLs case-insensitively', () => {
      const { isPostgresUrl } = require('../electrobun/host/open_url');
      assert.strictEqual(isPostgresUrl('postgresql://user:pass@localhost:5432/mydb'), true);
      assert.strictEqual(isPostgresUrl('postgres://localhost/mydb'), true);
      assert.strictEqual(isPostgresUrl('  POSTGRESQL://user@db.example.com/app  '), true);
      assert.strictEqual(isPostgresUrl('http://example.com'), false);
      assert.strictEqual(isPostgresUrl('file:///tmp/test.sql'), false);
      assert.strictEqual(isPostgresUrl(''), false);
      assert.strictEqual(isPostgresUrl(null), false);
      assert.strictEqual(isPostgresUrl(undefined), false);
    });

    it('extractPostgresUrlsFromArgv extracts connection URLs while ignoring binary and flags', () => {
      const { extractPostgresUrlsFromArgv } = require('../electrobun/host/open_url');
      const urls = extractPostgresUrlsFromArgv([
        '/Applications/Postbird.app/Contents/MacOS/Postbird',
        '--some-flag',
        'postgresql://alice@localhost:5432/app_dev',
        '  postgres://bob@127.0.0.1/staging  ',
        '/tmp/dump.sql',
      ]);
      assert.deepEqual(urls, [
        'postgresql://alice@localhost:5432/app_dev',
        'postgres://bob@127.0.0.1/staging',
      ]);
    });

    it('createOpenUrlManager buffers and deduplicates cold-start URLs, strips ssh_key, and forwards warm-start URLs immediately', () => {
      const { createOpenUrlManager, sanitizeIncomingPostgresUrl } = require('../electrobun/host/open_url');
      assert.strictEqual(
        sanitizeIncomingPostgresUrl('postgresql://u:p@ss@host:5432/db?sslmode=require&ssh_key=/Users/alice/.ssh/id_rsa&read_only=true'),
        'postgresql://u:p@ss@host:5432/db?sslmode=require&read_only=true'
      );
      assert.strictEqual(
        sanitizeIncomingPostgresUrl('postgresql://u@host:5432/db?SSH_KEY=/etc/passwd'),
        'postgresql://u@host:5432/db'
      );

      const forwarded: string[] = [];
      const manager = createOpenUrlManager({
        forwardToWebview: (url: string) => forwarded.push(url),
      });

      assert.strictEqual(manager.isWebviewReady(), false);
      assert.strictEqual(manager.handleIncomingUrl('http://ignored.example.com'), false);
      assert.strictEqual(manager.handleIncomingUrl('  postgresql://user@localhost:5432/cold_db?ssh_key=/tmp/k  '), true);
      // Duplicate cold-start URL (e.g. from both argv and open-url) should be deduplicated
      assert.strictEqual(manager.handleIncomingUrl('postgresql://user@localhost:5432/cold_db'), true);
      assert.strictEqual(manager.handleIncomingUrl('postgres://user@localhost:5432/cold_db_2'), true);
      assert.strictEqual(manager.getPendingCount(), 2);
      assert.deepEqual(forwarded, []);

      // Webview finishes initializing and drains pending URLs
      const pending = manager.consumePendingUrls();
      assert.deepEqual(pending, [
        'postgresql://user@localhost:5432/cold_db',
        'postgres://user@localhost:5432/cold_db_2',
      ]);
      assert.strictEqual(manager.isWebviewReady(), true);
      assert.strictEqual(manager.getPendingCount(), 0);
      assert.deepEqual(manager.consumePendingUrls(), []);

      // Subsequent warm-start open-url events forward immediately (including repeated opens)
      assert.strictEqual(manager.handleIncomingUrl('postgresql://user@localhost:5432/warm_db?ssh_key=/tmp/secret'), true);
      assert.strictEqual(manager.handleIncomingUrl('postgresql://user@localhost:5432/warm_db'), true);
      assert.strictEqual(manager.handleIncomingUrl('file:///tmp/not-pg.sql'), false);
      assert.deepEqual(forwarded, [
        'postgresql://user@localhost:5432/warm_db',
        'postgresql://user@localhost:5432/warm_db',
      ]);
    });

    it('electrobun.config.ts registers postgresql and postgres URL schemes', () => {
      const config = require('../electrobun.config').default;
      assert.ok(Array.isArray(config.app.urlSchemes), 'app.urlSchemes must be an array');
      assert.ok(config.app.urlSchemes.includes('postgresql'), 'urlSchemes must include postgresql');
      assert.ok(config.app.urlSchemes.includes('postgres'), 'urlSchemes must include postgres');
    });

    it('postbird.desktop declares x-scheme-handler for postgres and postgresql', () => {
      const nodeFs = require('fs');
      const desktop = nodeFs.readFileSync(require('path').join(__dirname, '../build_files/postbird.desktop'), 'utf8');
      assert.ok(desktop.includes('x-scheme-handler/postgres;'), 'desktop entry must declare x-scheme-handler/postgres');
      assert.ok(desktop.includes('x-scheme-handler/postgresql;'), 'desktop entry must declare x-scheme-handler/postgresql');
    });
  });

  describe('lib/dialogs showMessageBox RPC', () => {
    it('dialogs.confirm routes through __postbirdRpc.showMessageBox and maps response 0/1 to boolean', async () => {
      const dialogs = require('../lib/dialogs');
      let captured: any = null;
      (window as any).__postbirdRpc = {
        showMessageBox: async (params: any) => {
          captured = params;
          return { response: 0 };
        },
      };

      const confirmed = await dialogs.confirm('Delete row?', { button: 'Delete', detail: 'Cannot undo' });
      assert.strictEqual(confirmed, true);
      assert.strictEqual(captured.type, 'question');
      assert.strictEqual(captured.title, 'Postbird');
      assert.strictEqual(captured.message, 'Delete row?');
      assert.strictEqual(captured.detail, 'Cannot undo');
      assert.deepEqual(captured.buttons, ['Delete', 'Cancel']);
      assert.strictEqual(captured.cancelId, 1);

      (window as any).__postbirdRpc = {
        showMessageBox: async () => ({ response: 1 }),
      };
      const cancelled = await dialogs.confirm('Delete row?');
      assert.strictEqual(cancelled, false);
    });

    it('dialogs.alert routes through __postbirdRpc.showMessageBox', async () => {
      const dialogs = require('../lib/dialogs');
      let captured: any = null;
      (window as any).__postbirdRpc = {
        showMessageBox: async (params: any) => {
          captured = params;
          return { response: 0 };
        },
      };

      const res = await dialogs.alert('Something went wrong', { type: 'warning', detail: 'Details here' });
      assert.deepEqual(res, { response: 0 });
      assert.strictEqual(captured.type, 'warning');
      assert.strictEqual(captured.message, 'Something went wrong');
      assert.strictEqual(captured.detail, 'Details here');
      assert.deepEqual(captured.buttons, ['OK']);
    });

    it('dialogs.confirm falls back to alertify when showMessageBox returns fallback: true', async () => {
      const dialogs = require('../lib/dialogs');
      const prevAlertify = (window as any).alertify;
      let alertifyCalled = false;
      (window as any).__postbirdRpc = {
        showMessageBox: async () => ({ response: -1, fallback: true }),
      };
      (window as any).alertify = {
        labels: { ok: 'OK', cancel: 'Cancel' },
        confirm: (_msg: string, cb: (ok: boolean) => void) => {
          alertifyCalled = true;
          cb(true);
        },
      };
      try {
        const confirmed = await dialogs.confirm('Remove unsaved row?', { button: 'Remove' });
        assert.strictEqual(alertifyCalled, true);
        assert.strictEqual(confirmed, true);
      } finally {
        (window as any).alertify = prevAlertify;
      }
    });

    it('dialogs.prompt uses alertify even when showMessageBox RPC is present', async () => {
      const dialogs = require('../lib/dialogs');
      const prevAlertify = (window as any).alertify;
      let rpcCalled = false;
      let alertifyPromptCalled = false;
      (window as any).__postbirdRpc = {
        showMessageBox: async () => {
          rpcCalled = true;
          return { response: 0 };
        },
      };
      (window as any).alertify = {
        prompt: (_msg: string, cb: (ok: boolean, val: string) => void) => {
          alertifyPromptCalled = true;
          cb(true, 'new_name');
        },
      };
      try {
        const val = await dialogs.prompt('Rename:', 'old_name');
        assert.strictEqual(rpcCalled, false);
        assert.strictEqual(alertifyPromptCalled, true);
        assert.strictEqual(val, 'new_name');
      } finally {
        (window as any).alertify = prevAlertify;
      }
    });

    it('dialogs.alert falls back to alertify on fallback: true and on RPC rejection', async () => {
      const dialogs = require('../lib/dialogs');
      const prevAlertify = (window as any).alertify;
      const origConsoleError = console.error;
      let alertifyCalls = 0;

      (window as any).alertify = {
        labels: { ok: 'OK', cancel: 'Cancel' },
        alert: (_msg: string, cb: () => void) => {
          alertifyCalls++;
          cb();
        },
      };

      try {
        (window as any).__postbirdRpc = {
          showMessageBox: async () => ({ response: -1, fallback: true }),
        };
        const res1 = await dialogs.alert('Fallback alert');
        assert.deepEqual(res1, { response: 0 });
        assert.strictEqual(alertifyCalls, 1);

        console.error = () => {};
        (window as any).__postbirdRpc = {
          showMessageBox: async () => {
            throw new Error('RPC unavailable');
          },
        };
        const res2 = await dialogs.alert('Error fallback alert');
        assert.deepEqual(res2, { response: 0 });
        assert.strictEqual(alertifyCalls, 2);
      } finally {
        console.error = origConsoleError;
        (window as any).alertify = prevAlertify;
      }
    });

    it('dialogs.confirm falls back to alertify on RPC rejection', async () => {
      const dialogs = require('../lib/dialogs');
      const prevAlertify = (window as any).alertify;
      const origConsoleError = console.error;
      let alertifyCalled = false;

      (window as any).alertify = {
        labels: { ok: 'OK', cancel: 'Cancel' },
        confirm: (_msg: string, cb: (ok: boolean) => void) => {
          alertifyCalled = true;
          cb(false);
        },
      };

      try {
        console.error = () => {};
        (window as any).__postbirdRpc = {
          showMessageBox: async () => {
            throw new Error('RPC timeout');
          },
        };
        const res = await dialogs.confirm('Proceed?');
        assert.strictEqual(alertifyCalled, true);
        assert.strictEqual(res, false);
      } finally {
        console.error = origConsoleError;
        (window as any).alertify = prevAlertify;
      }
    });

    it('lib/alertify defers keyup listener so bubbling Escape keyup does not immediately cancel confirm', async () => {
      const prevAlertify = (window as any).alertify;
      const prevGlobalAlertify = (globalThis as any).alertify;
      const prevRaf = (globalThis as any).requestAnimationFrame;
      (globalThis as any).requestAnimationFrame = (cb: () => void) => cb();

      // Reload lib/alertify so window.alertify points to the real MacOSDialogController
      delete require.cache[require.resolve('../lib/alertify')];
      require('../lib/alertify');
      const realAlertify = (window as any).alertify;

      const bodyListeners: Record<string, Function[]> = {};
      const origAdd = document.body.addEventListener.bind(document.body);
      const origRemove = document.body.removeEventListener.bind(document.body);
      document.body.addEventListener = ((type: string, fn: any, ...rest: any[]) => {
        (bodyListeners[type] = bodyListeners[type] || []).push(fn);
        return origAdd(type, fn, ...rest);
      }) as any;
      document.body.removeEventListener = ((type: string, fn: any, ...rest: any[]) => {
        if (bodyListeners[type]) {
          bodyListeners[type] = bodyListeners[type].filter((f) => f !== fn);
        }
        return origRemove(type, fn, ...rest);
      }) as any;

      try {
        let resolved: boolean | null = null;
        realAlertify.confirm('Remove unsaved row?', (ok: boolean) => {
          resolved = ok;
        });

        // Simulate the same Escape keyup event bubbling to document.body synchronously
        for (const fn of [...(bodyListeners['keyup'] || [])]) {
          fn({ keyCode: 27, preventDefault: () => {} });
        }
        assert.strictEqual(resolved, null, 'bubbling Escape keyup in the same tick must not dismiss the modal');

        // After the next tick, pressing Escape should dismiss and resolve false
        await new Promise((r) => setTimeout(r, 15));
        for (const fn of [...(bodyListeners['keyup'] || [])]) {
          fn({ keyCode: 27, preventDefault: () => {} });
        }
        assert.strictEqual(resolved, false, 'subsequent Escape keyup should cancel the modal');
      } finally {
        realAlertify.hide();
        document.body.addEventListener = origAdd;
        document.body.removeEventListener = origRemove;
        (globalThis as any).requestAnimationFrame = prevRaf;
        (window as any).alertify = prevAlertify;
        (globalThis as any).alertify = prevGlobalAlertify;
      }
    });

    it('remote.dialog.showMessageBox routes through __postbirdRpc.showMessageBox when available', async () => {
      let captured: any = null;
      (window as any).__postbirdRpc = {
        showMessageBox: async (params: any) => {
          captured = params;
          return { response: 1 };
        },
      };

      const res = await remote.dialog.showMessageBox({
        type: 'warning',
        message: 'Truncate table?',
        buttons: ['Truncate', 'Cancel'],
        defaultId: 1,
        cancelId: 1,
      });
      assert.strictEqual(res.response, 1);
      assert.strictEqual(captured.title, 'Postbird');
      assert.strictEqual(captured.message, 'Truncate table?');
      assert.deepEqual(captured.buttons, ['Truncate', 'Cancel']);
    });

    it('app/ source files do not call native browser alert(), confirm(), or prompt()', () => {
      const nodeFs = require('fs');
      const nodePath = require('path');
      const appDir = nodePath.join(__dirname, '../app');
      const violations: string[] = [];
      const nativeDialogRe = /(^|[^.\w$])(window\.)?(confirm|alert|prompt)\s*\(/;

      const walk = (dir: string) => {
        for (const entry of nodeFs.readdirSync(dir, { withFileTypes: true })) {
          const full = nodePath.join(dir, entry.name);
          if (entry.isDirectory()) {
            walk(full);
          } else if (entry.name.endsWith('.ts') || entry.name.endsWith('.js')) {
            const rel = nodePath.relative(nodePath.join(__dirname, '..'), full);
            const lines = nodeFs.readFileSync(full, 'utf8').split('\n');
            lines.forEach((line: string, idx: number) => {
              const trimmed = line.trim();
              if (trimmed.startsWith('//') || trimmed.startsWith('*')) return;
              if (rel === 'app/logger.ts' && trimmed.startsWith('alert(')) return;
              if (nativeDialogRe.test(line)) {
                violations.push(`${rel}:${idx + 1}: ${trimmed}`);
              }
            });
          }
        }
      };

      walk(appDir);
      assert.deepEqual(violations, [], `Found native browser dialog calls in app/:\n${violations.join('\n')}`);
    });
  });

  describe('SQL File Drop & Load into Query Editor', () => {
    it('Query pane disables CodeMirror built-in dragDrop to prevent duplicate drop handling', () => {
      const nodeFs = require('fs');
      const nodePath = require('path');
      const querySrc = nodeFs.readFileSync(nodePath.join(__dirname, '../app/views/panes/query.ts'), 'utf8');
      assert(querySrc.includes('dragDrop: false'), 'CodeMirror config in query.ts must set dragDrop: false');
    });

    it('ImportController.loadIntoQueryEditor reads via RPC, strips temp drop prefix, closes dialog, and opens query tab', async () => {
      const ImportController = require('../app/controllers/import_controller');
      let rpcCall: any = null;
      (window as any).__postbirdRpc = {
        readFile: async (params: any) => {
          rpcCall = params;
          return { success: true, content: 'SELECT * FROM orders;', size: 21 };
        },
      };

      let dialogClosed = false;
      let shownTab = '';
      let openedSql = '';
      let openedLabel = '';

      const prevApp = (global as any).App;
      (global as any).App = {
        currentTab: {
          instance: {
            type: 'db_screen',
            view: {
              showTab: (tab: string) => {
                shownTab = tab;
              },
              queryPane: {
                openSqlInNewTab: (sql: string, label?: string) => {
                  openedSql = sql;
                  openedLabel = label || '';
                },
              },
            },
          },
        },
      };

      try {
        const ctrl = new ImportController();
        ctrl.filename = '/tmp/postbird-drop-1733552345678-check_user_orders.sql';
        ctrl.dialog = { close: () => { dialogClosed = true; } };

        await ctrl.loadIntoQueryEditor();

        assert.strictEqual(rpcCall.filePath, '/tmp/postbird-drop-1733552345678-check_user_orders.sql');
        assert.strictEqual(typeof rpcCall.maxBytes, 'number');
        assert.strictEqual(dialogClosed, true, 'Import dialog should close');
        assert.strictEqual(shownTab, 'query', 'Should switch to query tab');
        assert.strictEqual(openedSql, 'SELECT * FROM orders;');
        assert.strictEqual(openedLabel, 'check_user_orders.sql');
      } finally {
        (global as any).App = prevApp;
      }
    });

    it('ImportController.loadIntoQueryEditor confirms before loading large files', async () => {
      const ImportController = require('../app/controllers/import_controller');
      const rpcCalls: any[] = [];
      (window as any).__postbirdRpc = {
        readFile: async (params: any) => {
          rpcCalls.push(params);
          if (params.maxBytes) {
            return { success: false, tooLarge: true, size: 10 * 1024 * 1024 };
          }
          return { success: true, content: '-- big dump', size: 10 * 1024 * 1024 };
        },
      };

      let confirmCalled = false;
      let dialogClosed = false;
      let openedSql = '';

      const prevApp = (global as any).App;
      const prevU = (global as any).$u;
      (global as any).$u = {
        ...prevU,
        confirm: async () => {
          confirmCalled = true;
          return false; // user cancels
        },
        alert: () => {},
      };
      (global as any).App = {
        currentTab: {
          instance: {
            type: 'db_screen',
            view: {
              showTab: () => {},
              queryPane: {
                openSqlInNewTab: (sql: string) => { openedSql = sql; },
              },
            },
          },
        },
      };

      try {
        const ctrl = new ImportController();
        ctrl.filename = '/Users/pavel/big_dump.sql';
        ctrl.dialog = { close: () => { dialogClosed = true; } };

        await ctrl.loadIntoQueryEditor();

        assert.strictEqual(confirmCalled, true, 'Should prompt user for large file');
        assert.strictEqual(rpcCalls.length, 1, 'Should not retry readFile when user cancels');
        assert.strictEqual(dialogClosed, false, 'Should keep Import dialog open when user cancels');
        assert.strictEqual(openedSql, '');
      } finally {
        (global as any).App = prevApp;
        (global as any).$u = prevU;
      }
    });
  });

  describe('Connection ping via __postbirdRpc.ping', () => {
    it('should use __postbirdRpc.ping with timeoutMs when available', async () => {
      let receivedConfig: any = null;
      let receivedTimeout: any = null;
      (window as any).__postbirdRpc = {
        ping: async (config: any, timeoutMs: number) => {
          receivedConfig = config;
          receivedTimeout = timeoutMs;
          return { ok: true, latencyMs: 4.2 };
        },
      };

      const conn = new Connection();
      try {
        conn.connection = { config: { host: 'localhost', port: 5432, database: 'postbird_test' }, end: async () => {} } as any;
        conn.connectionState = 'connected';
        conn.lastSuccessfulQueryAt = Date.now() - 45000;

        const checked = await conn.pingIfStale(30000, 2500);
        assert.strictEqual(checked, true);
        assert.deepStrictEqual(receivedConfig, { host: 'localhost', port: 5432, database: 'postbird_test' });
        assert.strictEqual(receivedTimeout, 2500);
        assert.strictEqual(conn.connectionState, 'connected');
      } finally {
        await conn.close();
      }
    });

    it('should reject and mark disconnected when __postbirdRpc.ping returns ok: false', async () => {
      (window as any).__postbirdRpc = {
        ping: async () => ({ ok: false, latencyMs: 3001, error: 'Connection ping timed out after 3000ms', code: 'ETIMEDOUT' }),
      };

      const conn = new Connection();
      try {
        conn.connection = { config: { host: '10.0.0.1', port: 5432, database: 'prod' }, end: async () => {} } as any;
        conn.connectionState = 'connected';
        conn.lastSuccessfulQueryAt = Date.now() - 45000;

        let caught: any = null;
        try {
          await conn.pingIfStale(30000, 3000);
        } catch (err) {
          caught = err;
        }

        assert(caught !== null, 'pingIfStale should reject on ok: false');
        assert.strictEqual(caught.code, 'ETIMEDOUT');
        assert.strictEqual(conn.connectionState, 'disconnected');
      } finally {
        await conn.close();
      }
    });

    it('should test host pingPool directly against postbird_test', async () => {
      const { pingPool, disconnectPool } = await import('../electrobun/host/db_pool');
      const cfg = {
        user: process.env.PG_USER || process.env.USER || 'pavel',
        password: process.env.PG_PASSWORD || '',
        host: 'localhost',
        port: Number(process.env.PG_PORT) || 5432,
        database: 'postbird_test',
      };
      const res = await pingPool(cfg, 3000);
      assert.strictEqual(res.ok, true, `Expected pingPool to succeed, got: ${res.error}`);
      assert(typeof res.latencyMs === 'number' && res.latencyMs >= 0);
      await disconnectPool(cfg);
    });

    it('should preserve structured PostgreSQL error metadata from executeQuery through pg shim (#181)', async () => {
      const { executeQuery, disconnectPool } = await import('../electrobun/host/db_pool');
      const pgShim = require('../electrobun/shims/pg');
      const cfg = {
        user: process.env.PG_USER || process.env.USER || 'pavel',
        password: process.env.PG_PASSWORD || '',
        host: 'localhost',
        port: Number(process.env.PG_PORT) || 5432,
        database: 'postbird_test',
      };

      try {
        // 1. Host executeQuery returns structured error payload instead of throwing across RPC
        const rpcRes = await executeQuery('SELECT nonexistent_col_181 FROM pg_class', cfg);
        assert(rpcRes.error, 'executeQuery should return a structured error payload');
        assert(rpcRes.error.message.includes('nonexistent_col_181'));
        assert.strictEqual(rpcRes.error.errno, '42703');
        assert.strictEqual(rpcRes.error.severity, 'ERROR');
        assert.strictEqual(rpcRes.error.position, '8');

        // 2. Webview pg shim rehydrates all metadata fields onto the thrown Error
        (window as any).__postbirdRpc = {
          query: async () => rpcRes,
        };
        const client = new pgShim.Client(cfg);
        let caught: any = null;
        try {
          await client.query('SELECT nonexistent_col_181 FROM pg_class');
        } catch (err) {
          caught = err;
        }
        assert(caught instanceof Error, 'pg shim should throw an Error instance');
        assert(caught.message.includes('nonexistent_col_181'));
        assert.strictEqual(caught.errno, '42703');
        assert.strictEqual(caught.severity, 'ERROR');
        assert.strictEqual(caught.position, '8');
      } finally {
        await disconnectPool(cfg);
      }
    });
  });
});

export {};

