const QUERY_EDITOR_MAX_BYTES = 5 * 1024 * 1024; // 5 MB

function extractDisplayFilename (filePath: string): string {
  if (!filePath) return '';
  const base = filePath.split(/[\\/]/).pop() || filePath;
  return base.replace(/^postbird-drop-\d+-/, '');
}

class ImportController {
  
  dialog: Dialog.ImportFile
  filename: string
  
  constructor () {
    // TODO: Detect connected tab
  }

  get handler () {
    return App.currentTab.instance;
  }

  async doImport () {
    if (this.handler.type != "db_screen") {
      $u.alert("Please connect to database", {type: "warning"});
      return;
    }

    var files = await $u.openFileDialog('.sql');

    if (files && files.length > 0) {
      this.filename = files[0];
      this.showImportDialog();
    }
  }

  showImportDialog () {
    if (this.handler?.type !== "db_screen") {
      $u.alert("Please connect to a database before importing SQL", {type: "warning"});
      return;
    }
    var isTempDrop = /(?:^|[\\/])postbird-drop-\d+-/.test(this.filename || '');
    var home = process.env['HOME'] || '';
    var shorterName = isTempDrop
      ? extractDisplayFilename(this.filename)
      : (home ? this.filename.replace(new RegExp("^" + home), '~') : this.filename);
    this.dialog = new Dialog.ImportFile(
      this.handler,
      shorterName,
      (data) => {
        this.setOrCreateDatabase(data);
      },
      () => {
        this.loadIntoQueryEditor();
      }
    );
  }

  async loadIntoQueryEditor () {
    if (this.handler?.type !== "db_screen") {
      $u.alert("Please connect to a database first", {type: "warning"});
      return;
    }

    const rpc = typeof window !== "undefined" ? (window as any).__postbirdRpc : null;
    let content: string | undefined;

    if (rpc && typeof rpc.readFile === "function") {
      let res = await rpc.readFile({ filePath: this.filename, maxBytes: QUERY_EDITOR_MAX_BYTES });
      if (res && res.tooLarge) {
        const sizeMb = ((res.size || 0) / (1024 * 1024)).toFixed(1);
        const confirmed = await $u.confirm(
          `This file is ${sizeMb} MB and may slow down the Query Editor.`,
          {
            type: "warning",
            detail: "For large SQL dumps, using 'Import File' is recommended. Open in Query Editor anyway?",
            buttons: ["Open Anyway", "Cancel"],
            defaultId: 1
          }
        );
        if (!confirmed) return;
        res = await rpc.readFile({ filePath: this.filename });
      }
      if (!res || !res.success) {
        $u.alert(res?.error || "Could not read file", { type: "error" });
        return;
      }
      content = res.content ?? "";
    } else {
      try {
        const fsMod = require("fs");
        content = fsMod.readFileSync(this.filename, "utf8");
      } catch (err: any) {
        $u.alert(err?.message || "Could not read file", { type: "error" });
        return;
      }
    }

    if (this.dialog) {
      this.dialog.close();
    }

    const label = extractDisplayFilename(this.filename);
    this.handler.view.showTab('query');
    if (this.handler.view.queryPane && typeof this.handler.view.queryPane.openSqlInNewTab === 'function') {
      this.handler.view.queryPane.openSqlInNewTab(content, label);
    }
  }

  setOrCreateDatabase (data) {
    if (data.database == '**create-db**') {
      if (!data.new_database_name || data.new_database_name == '') {
        $u.alert('Please fill database name');
        return;
      }

      this.dialog.addMessage("Creating database '" + data.new_database_name + "'\n");
      this.handler.createDatabase({dbname: data.new_database_name}).then(() => {
        //this.dialog.addMessage("OK\n");
        this.loadSqlFile();
      });
    } else {
      this.dialog.addMessage("Select database '" + data.database + "'\n");
      this.handler.setDatabase(data.database, () => {
        //this.dialog.addMessage("OK\n");
        this.loadSqlFile();
      });
    }
  }

  loadSqlFile () {
    this.dialog.startImporting();
    //this.dialog.addMessage("Importing " + this.filename + " ...");
    var importer = new SqlImporter(this.filename);

    importer.onMessage(message => {
      this.dialog.addMessage(message);
    });

    importer.doImport(this.handler.connection, (success) => {
      console.log("Import finish: " + (success ? "SUCCESS" : "FAILURE") + " File: " + this.filename);
      this.dialog.addMessage(success ? "SUCCESS" : "FAILURE");
      this.dialog.showCloseButton();
      this.handler.fetchTablesAndSchemas();
    }).catch(error => {
      if (typeof error == 'string') {
        this.dialog.addMessage(error);
      } else {
        this.dialog.addMessage(`ERROR:\n${error.message}\n`);
      }
    });
  }
}

module.exports = ImportController;
(global as any).ImportController = ImportController;