const {dialog} = require('@electron/remote');


class DbScreenView {

  
  handler: DbScreen
  currentTab: string

  content: JQuery<HTMLElement>
  databaseSelect: JQuery<HTMLElement>
  tablesList: JQuery<HTMLElement>
  sidebar: JQuery<HTMLElement>
  topTabs: JQuery<HTMLElement>
  tabContents: JQuery<HTMLElement>
  currentTableNode: JQuery<HTMLElement>

  extensionsPane: Pane.Extensions
  contentPane: Pane.Content
  queryPane: Pane.Query
  usersPane: Pane.Users
  structurePane: Pane.Structure
  proceduresPane: Pane.Procedures
  infoPane: Pane.Info
  monitoringPane: Pane.Monitoring
  sidebarResizer: any;
  

  constructor (handler) {
    this.handler = handler;

    this.content = $u(App.renderView('main'));

    this.databaseSelect = this.content.find('.databases select');
    this.tablesList = this.content.find('.sidebar .tables ul');
    this.sidebar = this.content.find('.sidebar');

    this.topTabs = this.content.find('.main > .window-tabs > .tab, .sidebar ul.extras li[tab]');
    this.tabContents = this.content.find('.main > .window-content');

    if (this.handler.connection?.options?.read_only) {
      this.content.addClass('read-only-mode');
    }

    this.initializePanes();
    this.initEvents();
  }

  initEvents () {
    this.topTabs.forEach((el) => {
      $u(el).bind('click', (e) => {
        var tabName = el.getAttribute('tab');
        e.preventDefault();
        this.showTab(tabName);
      });
    });

    this.sidebar.find('a.addTable').bind('click', this.newTableDialog.bind(this));
    this.sidebar.find('a.reloadStructure').bind('click', this.reloadStructure.bind(this));

    this.sidebar.find('input.filter-tables')
      .bind('keyup', $u.debounce(this.filterTables, 500).bind(this));
    this.sidebar.find('span.clear-filter').bind('click', () => {
      this.clearTablesFilter();
    })

    this.databaseSelect.bind('change', (e) => {
      var value = '' + $u(e.target).val();

      if (value == '**create-db**') {
        this.hideDatabaseContent();
      } else {
        this.showDatabaseContent();
      }

      if (value == '**create-db**') {
        e.preventDefault();
        new Dialog.NewDatabase(this.handler);
        $u(e.target).val('');
      } else if (value == '**refresh-list**') {
        $u(e.target).val('');
        e.preventDefault();
        this.handler.fetchDbList();
      } else {
        this.handler.selectDatabase(value, () => {
          this.clearTablesFilter({show: false});
        });
      }
    });

    var tablesBlock = this.content.find('.sidebar .tables');
    var showSchemasCheckbox = this.content.find('.show-system-tables input');

    // Restore "Show Schemas" checkbox state from localStorage (#80)
    if (typeof window !== 'undefined' && window.localStorage && window.localStorage.getItem('postbird:showSchemas') === '1') {
      showSchemasCheckbox.prop('checked', true);
      tablesBlock.removeClass('without-system-tables');
    }

    showSchemasCheckbox.bind('change', (e) => {
      var checkbox = e.target  as HTMLInputElement ;
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem('postbird:showSchemas', checkbox.checked ? '1' : '0');
      }
      if (checkbox.checked) {
        tablesBlock.removeClass('without-system-tables');
      } else {
        tablesBlock.addClass('without-system-tables');
      }
    });

    const tablesMenu: Record<string, any> = {};
    if (!this.handler.connection?.options?.read_only) {
      tablesMenu["Create Table"] = this.newTableDialog.bind(this);
    }
    tablesMenu["Refresh Tables"] = this.reloadStructure.bind(this);
    $u.contextMenu(this.tablesList, tablesMenu);

    this.sidebarResizer = new SidebarResize(this.content.find('.resize-handler'));
  }

  // Public API
  setDabase (database, callback) {
    this.databaseSelect.val(database);
    this.showDatabaseContent();
    this.handler.selectDatabase(database, callback);
  }

  showDatabaseContent () {
    this.sidebar.addClass('database-selected');
  }

  hideDatabaseContent () {
    this.sidebar.removeClass('database-selected');
  }

  initializePanes () {
    ['Users', 'Extensions', 'Query', 'Content', 'Structure', 'Procedures', 'Info', 'Monitoring'].forEach(paneName => {
      this[paneName.toLowerCase() + "Pane"] = new Pane[paneName](this);
    });
  }

  renderDbList (databases) {
    this.databaseSelect.empty();
    this.databaseSelect.append($u('<option>'))

    databases.forEach((dbname) => {
      this.databaseSelect.append(buildOption(dbname, dbname));
    });

    const dividerOpt = document.createElement('option');
    dividerOpt.disabled = true;
    dividerOpt.textContent = '-----';
    this.databaseSelect.append(dividerOpt);

    if (!this.handler.connection?.options?.read_only) {
      this.databaseSelect.append(buildOption('Create Database', '**create-db**'));
    }
    this.databaseSelect.append(buildOption('Refresh List', '**refresh-list**'));

    if (this.handler.database) {
      this.databaseSelect.val(this.handler.database);
    }
  }

  renderTablesAndSchemas (data, currentSchema, currentTable) {
    this.tablesList.empty();

    var tableTypes = {
      "VIEW": 'View',
      "BASE TABLE": 'Table',
      "MATERIALIZED VIEW": 'Mat. View',
      "FOREIGN TABLE": "Foreign Table",
      "LOCAL TEMPORARY": "Temporary Table",
      'SEQUENCE': 'Sequence'
    };

    Object.keys(data).sort((a, b) => {
      // preserve public shema as first always
      if (a > b || b === 'public') return 1;
      if (a < b) return -1;
      return 0;
    }).forEach((schema) => {
      var schemaTree = dom.li({ "schema-name": schema },
        dom.span(schema),
        dom.ul()
      );
      var schemaList = schemaTree.querySelector('ul')!;
      if (schema == 'public') $u(schemaTree).addClass('open');

      $u(schemaTree).find('span').bind('click', () => {
        $u(schemaTree).toggleClass('open');
      });

      // open if selected
      if (currentSchema == schema) {
        $u(schemaTree).addClass('open');
      }

      data[schema].forEach((table) => {
        var tableTitle = tableTypes[table.table_type] || table.table_type;

        var tableNode = dom.li({
          title: tableTitle,
          'table-name': table.table_name,
          'table-type': table.table_type
        }, table.table_name);

        $u(tableNode).single_double_click((e) => {
          if (e.target.tagName == "INPUT") return;
          e.preventDefault();
          this.handler.tableSelected(schema, table.table_name);
        }, (e) => {
          if (e.target.tagName == "INPUT") return;
          e.preventDefault();
          this.renameTable(tableNode, schema, table.table_name);
        }, 170);

        if (!tableTypes[table.table_type]) {
          try {
            throw new Error(`Unknown table type: ${table.table_type}`);
          } catch (error) {
            errorReporter(error, false);
          }

          table.table_type = "BASE TABLE";
        }

        var actions = {
          'View': () => {
            this.handler.tableSelected(schema, table.table_name);
          }
        };
        const isReadOnly = Boolean(this.handler.connection?.options?.read_only);
        if (table.table_type != 'SEQUENCE' && !isReadOnly) {
          actions['separator1'] = 'separator';
          actions['Rename'] = () => {
            this.renameTable(tableNode, schema, table.table_name);
          }
        }

        if (table.table_type == "BASE TABLE" && !isReadOnly) {
          actions['Truncate Table'] = () => {
            this.truncateTable(schema, table.table_name);
          };
          if (this.handler.connection?.supportRepack?.()) {
            actions['Repack Table (Concurrently)'] = () => {
              this.repackTable(schema, table.table_name);
            };
          }
        }

        actions[`Show ${tableTitle} SQL`] = () => {
          this.showTableSql(schema, table.table_name, tableTitle);
        };
        if (table.table_type == 'MATERIALIZED VIEW' && !isReadOnly) {
          actions[`Refresh Mat. View`] = () => {
            this.handler.refreshMatView(schema, table.table_name).then(res => {
              $u.alert(`Refreshed materialized view ${table.table_name}`, {info: 'info'});
            });
          };
        }
        if (table.table_type != 'SEQUENCE' && !isReadOnly) {
          actions[`separator2`] = 'separator';
          actions[`Drop ${tableTitle}`] = () => {
            this.handler.dropRelation(schema, table.table_name, (res, error) => {
              if (error) {
                var errorMsg = "" + error.toString();
                if (error.detail) errorMsg += "\n----\n" + error.detail;
                if (error.hint) errorMsg += "\n----\n" + error.hint;
                $u.alert(errorMsg);
              } else {
                if (this.handler.currentTable == table.table_name) {
                  this.eraseCurrentContent();
                }
              }
            });
          };
        }

        $u.contextMenu(tableNode, actions);
        tableNode.addEventListener('contextmenu', (event) => {
          this.handler.tableSelected(schema, table.table_name);
        });

        $u(schemaList).append(tableNode);

        if (currentSchema == schema && table.table_name == currentTable) {
          $u(tableNode).addClass('selected');
          this.currentTableNode = $u(tableNode);
        }
      });

      this.tablesList.append(schemaTree);
    });
  }

  setSelected (schema, relation) {
    var node = this.sidebar.find(`[schema-name='${schema}'] [table-name='${relation}']`);

    if (this.currentTableNode) {
      this.currentTableNode.removeClass('selected');
    }
    this.currentTableNode = node;
    this.currentTableNode.addClass('selected');
  }

  reloadStructure () {
    this.handler.fetchTablesAndSchemas();
  }

  clearTablesFilter (options = {show: true}) {
    $u('input.filter-tables').val(null);
    if (options.show !== false) {
      $u('li[table-name]').show();
    }
    this.sidebar.find('.tables-filter').removeClass('has-filter-value');
  }

  filterTables (event) {
    const name = event.target.value;
    //console.log('name', name, !!name);
    if (name) {
      this.sidebar.find('.tables-filter').addClass('has-filter-value');
      $u('li[table-name]').hide().each((i, element) => {
        var tableName = $(element).attr('table-name').toLowerCase();
        if (tableName.includes(name.toLowerCase())) {
          $(element).show();
        }
      });
    } else {
      this.clearTablesFilter();
    }
  }

  renameTable (node, schema, tableName) {
    if (this.handler.connection?.options?.read_only) {
      $u.alert("Read-only mode active: renaming tables is disabled");
      return;
    }
    node = $u(node);
    node.html(`<input value="${tableName}" type="text" class="edit-table-field">`);
    var input = node.find('input');
    input.focus();
    setTimeout(() => { input[0].setSelectionRange(0, 999); }, 20);

    input.bind('keyup', (e) => {
      if (e.keyCode == 27) {
        node.html(tableName);
      }
    });

    var submitted = false;

    $u.listenClickOutside(input, {}, (action) => {
      if (submitted) {
        return;
      }
      if (action == 'click') {
        var newValue = input.val();
        if (newValue != tableName) {
          this.handler.renameTable(schema, tableName, newValue);
          tableName = newValue;
        }
      }
      node.html(tableName);
    });

    input.bind('keypress', (e) => {
      if (e.keyCode == 13) {
        // Enter key pressed
        var newValue = e.target.value;
        node.html(e.target.value);
        this.handler.renameTable(schema, tableName, newValue);
        submitted = true;
      }
    });
  }

  showTab (name) {
    if (this.currentTab) {
      this.topTabs.filter('.' + this.currentTab).removeClass('active');
      this.tabContents.filter('.' + this.currentTab).removeClass('active');
    }

    this.topTabs.filter('.' + name).addClass('active');
    this.tabContents.filter('.' + name).addClass('active');
    this.currentTab = name;
    var currentTabEl = this.tabContents.filter('.' + this.currentTab);

    if (!currentTabEl.attr('unchangeable')) {
      currentTabEl.empty().html('<span class="tab-loader">Getting data ...</span>');
    }

    return this.handler.activateTab(name, true);
  }

  async truncateTable (schema, tableName) {
    if (this.handler.connection?.options?.read_only) {
      $u.alert("Read-only mode active: truncating tables is disabled");
      return;
    }
    var confirmRes = await dialog.showMessageBox({
      type: 'question',
      buttons: ['Truncate', 'Cancel'],
      defaultId: 0,
      message: `Truncate table ${schema}.${tableName}?`,
      detail: `All records will be removed. And table will be locked during this operation`,
      checkboxLabel: "Truncate tables with foreign-key references"
    });

    if (confirmRes.response == 0) {
      try {
        var res = await this.handler.truncateTable(schema, tableName, confirmRes.checkboxChecked);
        dialog.showMessageBox({
          type: "info",
          message: "Table successfully truncated",
          detail: `Complete in ${res.time} ms.`
        });
      } catch (error) {
        var errorMsg = "" + error.toString();

        if (error.detail) errorMsg += "\n----\n" + error.detail;
        if (error.hint) errorMsg += "\n----\n" + error.hint;

        if (!errorMsg.includes(error.query)) errorMsg += "\n----\nSQL: " + error.query;

        dialog.showMessageBox({
          type: "error",
          message: `Error while truncating ${schema}.${tableName}`,
          detail: errorMsg
        });
      }
    }
  }

  async repackTable (schema, tableName) {
    if (this.handler.connection?.options?.read_only) {
      $u.alert("Read-only mode active: repacking tables is disabled");
      return;
    }
    var confirmRes = await dialog.showMessageBox({
      type: 'question',
      buttons: ['Repack Concurrently', 'Cancel'],
      defaultId: 0,
      cancelId: 1,
      message: `Repack table ${schema}.${tableName}?`,
      detail: `Reclaims disk space and removes table bloat online without blocking reads or writes (PostgreSQL 19+).`
    });

    if (confirmRes.response == 0) {
      try {
        var res = await this.handler.repackTable(schema, tableName, true);
        dialog.showMessageBox({
          type: "info",
          message: "Table successfully repacked",
          detail: `Complete in ${res.time} ms.`
        });
      } catch (error) {
        var errorMsg = "" + error.toString();

        if (error.detail) errorMsg += "\n----\n" + error.detail;
        if (error.hint) errorMsg += "\n----\n" + error.hint;

        if (error.query && !errorMsg.includes(error.query)) errorMsg += "\n----\nSQL: " + error.query;

        dialog.showMessageBox({
          type: "error",
          message: `Error while repacking ${schema}.${tableName}`,
          detail: errorMsg
        });
      }
    }
  }

  setTabMessage (message) {
    if (!this.currentTab) return;

    var currentTabEl = this.tabContents.filter('.' + this.currentTab);

    if (!currentTabEl.attr('unchangeable')) {
      currentTabEl.empty().html('<span class="tab-message">' + message + '</span>');
    }
  }

  setTabContent (tabName, content) {
    var container = this.tabContents.filter('.' + tabName);
    //container.empty().append(content);
    container.removeChildren().fasterAppend(content);
  }

  eraseCurrentContent () {
    if (this.currentTab) {
      this.topTabs.filter('.' + this.currentTab).removeClass('active');
      this.tabContents.filter('.' + this.currentTab).removeClass('active').html("");
    }
  }

  tabContent (tabName) {
    return this.tabContents.filter('.' + tabName);
  }

  newTableDialog () {
    if (this.handler.connection?.options?.read_only) {
      $u.alert("Read-only mode active: creating tables is disabled");
      return;
    }
    new Dialog.NewTable(this.handler);
  }

  async showTableSql (schema, table, tableTypeTitle) {
    App.startLoading(`Getting ${tableTypeTitle.toLowerCase()} definition sql...`);
    try {
      var source = await this.handler.getTableSql(schema, table)
      new Dialog.ShowSql(`${tableTypeTitle} ${table}`, source);
    } catch (error) {
      $u.alertError("Error getting source", {
        detail: App.humanErrorMessage(error, {showQuery: true})
      })
    } finally {
      App.stopLoading();
    }
  }

  showConnectionLostIcon () {
    var lostIcon = dom.a({
      title: "Server is disconnected (click to reconnect)",
      onClick: () => this.handler.showConnectionLostDialog()
    });
    this.content.find('span.connection-lost')
      .removeClass('checking connected')
      .removeAttr('title')
      .empty()
      .append(lostIcon);
  }

  showConnectionChecking (label: string = 'Checking...') {
    this.content.find('span.connection-lost')
      .removeClass('connected')
      .addClass('checking')
      .attr('title', label === 'Checking...' ? 'Checking connection' : label)
      .text(label);
  }

  showConnectionConnected () {
    this.content.find('span.connection-lost')
      .removeClass('checking')
      .addClass('connected')
      .attr('title', 'Connected')
      .text('Connected');
  }

  clearConnectionStatus () {
    this.content.find('span.connection-lost')
      .removeClass('checking connected')
      .removeAttr('title')
      .empty();
  }

  hideConnectionLostIcon () {
    this.clearConnectionStatus();
  }
}

(global as any).DbScreenView = DbScreenView;
