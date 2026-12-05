class LoginScreen {

  
    type: string;
    content: JQuery<HTMLElement>;
    connections: JQuery<HTMLElement>;
    standardForm: LoginStandardForm;
    urlForm: LoginPostgresUrlForm;
    savedConnections: any; // Hash<string, SavedConn>;
    connectionName: string;
    activeForm: string;
  

  constructor (cliConnectString) {
    this.type = "login_screen";
    this.activeForm = 'standard';

    this.content = App.renderView('login_screen');
    this.standardForm = new LoginStandardForm(this, this.content);
    this.urlForm = new LoginPostgresUrlForm(this, this.content);
    this.connections = this.content.find('ul.connections');

    this.content.find('textarea').forEach(el => {
      $u.textareaAutoSize(el);
    });

    this.initEvents();

    this.fillSavedConnections();

    Model.SavedConn.loadAndMigrate().then((updated: boolean) => {
      if (updated) {
        this.fillSavedConnections();
        if (Object.keys(this.savedConnections).length > 0 && !this.connectionName) {
          this.connectionName = Object.keys(this.savedConnections)[0];
          this.connectionSelected(this.connectionName);
        }
      }
    });

    if (Object.keys(this.savedConnections).length > 0) {
      this.connectionName = Object.keys(this.savedConnections)[0];
      this.connectionSelected(this.connectionName);
    } else {
      this.showStandardPane();
      this.fillForm({user: process.env.USER || 'user'});
    }

    if (cliConnectString) {
      this.makeConnection(cliConnectString, {});
    } else {
      this.checkAutoLogin();
    }
  }

  initEvents() {
    PaneBase.prototype.initEvents.call(this, this.content);

    this.content.find('input, textarea').attr({
      autocapitalize: 'none',
      autocorrect: 'off',
      spellcheck: 'false',
      autocomplete: 'off'
    });

    this.content.find('a.go-to-help').bind('click', () => {
      var help = HelpScreen.open();
      help.activatePage("get-postgres");
    });
  }

  executeHandler (exec: string) {
    return PaneBase.prototype.executeHandler.call(this, exec);
  }

  showPart (name) {
    this.activeForm = name;
    this.content.find('.middle-window-content').hide();
    this.content.find('.middle-window-content.' + name).show().css('display', 'block');
    this.content.find('.middle-window').attr('active-part', name);
  }

  showStandardPane () {
    this.content.find('.header-tabs a').removeClass('selected').attr('aria-selected', 'false');
    this.content.find('.header-tabs .login-with-password').addClass('selected').attr('aria-selected', 'true');
    this.showPart('standard');
  }

  showUrlPane () {
    this.content.find('.header-tabs a').removeClass('selected').attr('aria-selected', 'false');
    this.content.find('.header-tabs .enter-postgres-url').addClass('selected').attr('aria-selected', 'true');
    this.showPart('postgres-url');
  }

  showExtraLogingFields () {
    this.content.find('.middle-window').toggleClass('extra-login-fields-open');
  }

  setExtraLoginFieldsOpen (open: boolean) {
    this.content.find('.middle-window').toggleClass('extra-login-fields-open', open);
  }

  fillSavedConnections () {
    this.connections.empty();
    this.savedConnections = Model.SavedConn.savedConnections();

    ObjectKit.forEach(this.savedConnections, (name, params) => {
      var isSelected = name === this.connectionName;
      var line = dom.li({
        'data-auto-connect': params.auto_connect,
        'data-read-only': params.read_only ? 'true' : 'false',
        'data-name': name,
        'role': 'option',
        'tabindex': '0',
        'aria-selected': isSelected ? 'true' : 'false'
      });

      var iconWrap = document.createElement('span');
      iconWrap.className = 'connection-icon';
      iconWrap.setAttribute('aria-hidden', 'true');
      iconWrap.innerHTML = '<svg width="13" height="13" viewBox="0 0 16 16" fill="none"><ellipse cx="8" cy="3.5" rx="5.5" ry="2.2" stroke="currentColor" stroke-width="1.3"/><path d="M2.5 3.5v9c0 1.22 2.46 2.2 5.5 2.2s5.5-.98 5.5-2.2v-9" stroke="currentColor" stroke-width="1.3"/><path d="M2.5 8c0 1.22 2.46 2.2 5.5 2.2s5.5-.98 5.5-2.2" stroke="currentColor" stroke-width="1.3"/></svg>';
      line.appendChild(iconWrap);

      var labelSpan = document.createElement('span');
      labelSpan.className = 'connection-label';
      labelSpan.textContent = name;
      line.appendChild(labelSpan);

      if (params.read_only || params.auto_connect) {
        var badges = document.createElement('span');
        badges.className = 'connection-badges';
        if (params.read_only) {
          var roBadge = document.createElement('span');
          roBadge.className = 'conn-badge conn-badge-ro';
          roBadge.textContent = 'RO';
          roBadge.title = 'Read-only mode';
          badges.appendChild(roBadge);
        }
        if (params.auto_connect) {
          var autoBadge = document.createElement('span');
          autoBadge.className = 'conn-badge conn-badge-auto';
          autoBadge.textContent = 'AUTO';
          autoBadge.title = 'Connect on start';
          badges.appendChild(autoBadge);
        }
        line.appendChild(badges);
      }

      if (isSelected) {
        line.classList.add('selected');
      }

      line.addEventListener('keydown', (e: KeyboardEvent) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          this.connectionSelected(name);
          this.submitCurrentForm();
        } else if (e.key === ' ') {
          e.preventDefault();
          this.connectionSelected(name);
        } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault();
          var sibling = (e.key === 'ArrowDown' ? line.nextElementSibling : line.previousElementSibling) as HTMLElement | null;
          if (sibling) {
            var siblingName = sibling.getAttribute('data-name');
            if (siblingName) {
              this.connectionSelected(siblingName);
              sibling.focus();
            }
          }
        }
      });

      $u.contextMenu(line, {
        "Fill form with ...": () => { this.fillForm(params) },
        "Connect": () => {
          this.fillForm(params);
          this.submitCurrentForm();
        },
        'separator': 'separator',
        "Rename": () => {
          this.renameConnection(name);
        },
        "Delete": () => {
          this.deleteConnection(name);
        }
      });

      // if (name == currentConnection) {
      //   $u(line).addClass('selected');
      //   this.connectionSelected(name, params, line);
      // }

      $u(line).single_double_click_nowait((e) => {
        this.connectionSelected(name);
      }, (e) => {
        this.connectionSelected(name);
        this.submitCurrentForm();
      });

      this.connections.append(line)
    });
  }

  connectionSelected (name) {
    var params = this.savedConnections[name];
    var line = this.connections.find(`[data-name='${name}']`);

    this.connections.find('.selected').removeClass('selected').attr('aria-selected', 'false');
    $u(line).addClass('selected').attr('aria-selected', 'true');
    this.connectionName = name;
    this.fillForm(params);
    if (params.type == 'url') {
      this.showUrlPane();
      this.urlForm.setButtonShown(false);
    } else {
      this.showStandardPane();
      this.standardForm.setButtonShown(false);
    }
    //this.setButtonShown(false);
  }

  std_testConnection () {
    this.standardForm.testConnection();
  }

  url_testConnection () {
    this.urlForm.testConnection();
  }

  addNewConnection () {
    this.connections.find('.selected').removeClass('selected').attr('aria-selected', 'false');
    this.connectionName = "**new**";
    this.showStandardPane();
    this.fillForm({connection_name: "", host: "localhost", user: "", password: "", database: "", port: ""});
    this.standardForm.form.find('[name=connection_name]').focus();
    this.standardForm.setButtonShown(true);
    this.urlForm.setButtonShown(true);
    var data = {
      type: 'url',
      url: null,
      auto_connect: false
    };
    Model.SavedConn.saveConnection('**new**', data);
    this.fillSavedConnections();
  }

  fillForm (params) {
    var hasSsh = Boolean(params && (params.ssh_host || params.ssh_user || params.ssh_key));
    this.setExtraLoginFieldsOpen(hasSsh);

    if (params && params.type == "url") {
      this.urlForm.fillForm(params);
      this.standardForm.fillForm({});
      this.activeForm = 'postgres-url';
    } else {
      this.standardForm.fillForm(params || {});
      this.urlForm.fillForm({});
      this.activeForm = 'standard';
    }
  }

  submitCurrentForm() {
    if (this.activeForm == 'standard') {
      this.standardForm.onFormSubmit();
    } else {
      this.urlForm.onFormSubmit();
    }
  }

  async renameConnection (name, filledValue = null) {
    var newName = await $u.prompt("Rename connection?", filledValue || name);
    if (newName) {
      if (Model.SavedConn.hasConnection(newName)) {
        await $u.alert(`Connection '${newName}' already exists`, {detail: "Choose another connection name"})
        this.renameConnection(name, newName);
      } else {
        Model.SavedConn.renameConnection(name, newName);
        this.fillSavedConnections();
      }
    }
  }

  deleteConnection (name) {
    window.alertify.labels.ok = "Remove";
    window.alertify.confirm("Remove connection " + name + "?", (res) => {
      window.alertify.labels.ok = "OK";
      if (res) {
        Model.SavedConn.removeConnection(name);
        this.fillSavedConnections();
      }
    });
  }

  std_saveAndConnect (e) {
    $u.stopEvent(e);
    this.standardForm.saveAndConnect();
  }

  url_saveAndConnect (e) {
    $u.stopEvent(e);
    this.urlForm.saveAndConnect();
  }

  makeConnection (connectionOptions, options, callback  ?: Function ) {
    App.openConnection(connectionOptions, options.name || this.connectionName, callback);
  }

  checkAutoLogin () {
    var autoConnect = null;
    ObjectKit.forEach(this.savedConnections, (key, connection) => {
      if (!autoConnect && connection.auto_connect) {
        autoConnect = key;
      }
    });

    if (autoConnect) {
      var connection = this.savedConnections[autoConnect];
      console.log("Connecting to auto-connect saved connection: " + autoConnect, connection);
      App.startLoading("Connecting...", 500, {
        cancel() {
          App.stopRunningQuery();
          App.stopLoading();
        }
      });
      this.connectionSelected(autoConnect);
      this.submitCurrentForm();
    }
  }

  isNewConnection () {
    return this.connectionName == "**new**";
  }

  sameAsCurrent (formData) {
    return Model.SavedConn.isEqualWithSaved(this.connectionName, formData);
  }
}

(global as any).LoginScreen = LoginScreen;
