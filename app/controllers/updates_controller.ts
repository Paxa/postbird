var remote = require('@electron/remote');
var semver = require('../../lib/semver').default || require('../../lib/semver');
var strftime = require('../../lib/strftime').default || require('../../lib/strftime');


interface UpdatesController_Options {
  showLoading?: boolean
  showAlreadyLatest?: boolean
}

interface InstallDialogOptions {
  canAutoUpdate?: boolean
  releasesPage?: string
}

type UpdatePhase = "idle" | "downloading" | "ready" | "applying" | "error";

interface UpdateStatusPayload {
  status: string;
  message: string;
  progress?: number;
  bytesDownloaded?: number;
  totalBytes?: number;
  errorMessage?: string;
}

interface ActiveUpdateState {
  phase: UpdatePhase;
  targetVersion: string;
  currentVersion: string;
  releasesPage: string;
  statusText: string;
  progress: number | null;
  bytesDownloaded?: number;
  totalBytes?: number;
  errorMessage?: string;
  hidden: boolean;
}

function formatBytes(bytes?: number): string {
  if (typeof bytes !== "number" || !isFinite(bytes) || bytes < 0) return "";
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  const mb = kb / 1024;
  if (mb < 1024) return `${mb.toFixed(1)} MB`;
  return `${(mb / 1024).toFixed(2)} GB`;
}

function describeUpdateStatus(payload: UpdateStatusPayload): { text: string; progress: number | null } {
  const pct = typeof payload.progress === "number" && isFinite(payload.progress)
    ? Math.max(0, Math.min(100, Math.round(payload.progress)))
    : null;

  switch (payload.status) {
    case "download-starting":
    case "checking-local-tar":
    case "fetching-patch":
      return { text: payload.message || "Preparing download...", progress: pct };
    case "downloading":
    case "downloading-patch":
    case "downloading-full-bundle":
    case "download-progress":
      return { text: payload.message || "Downloading update...", progress: pct };
    case "applying-patch":
    case "patch-applied":
    case "extracting-version":
    case "decompressing":
      return { text: payload.message || "Extracting update...", progress: pct };
    case "download-complete":
      return { text: payload.message || "Update downloaded and ready to install", progress: 100 };
    case "applying":
    case "extracting":
    case "replacing-app":
    case "launching-new-version":
      return { text: payload.message || "Applying update and restarting...", progress: null };
    case "complete":
      return { text: payload.message || "Update complete", progress: 100 };
    case "error":
      return { text: payload.errorMessage || payload.message || "Update failed", progress: null };
    default:
      return { text: payload.message || "Updating...", progress: pct };
  }
}

class UpdatesController {

  releasesUrl: string
  releasesPage: string

  static activeState: ActiveUpdateState = {
    phase: "idle",
    targetVersion: "",
    currentVersion: "",
    releasesPage: "https://github.com/Paxa/postbird/releases",
    statusText: "",
    progress: null,
    hidden: false,
  };

  static modalEl: HTMLElement | null = null;
  static statusUnsubscribe: (() => void) | null = null;

  constructor() {
    this.releasesUrl = "https://api.github.com/repos/Paxa/postbird/releases";
    this.releasesPage = "https://github.com/Paxa/postbird/releases";
  }

  static isUpdateActive(): boolean {
    const phase = UpdatesController.activeState.phase;
    return phase === "downloading" || phase === "ready" || phase === "applying";
  }

  static resetState() {
    if (UpdatesController.statusUnsubscribe) {
      try {
        UpdatesController.statusUnsubscribe();
      } catch {}
      UpdatesController.statusUnsubscribe = null;
    }
    if (UpdatesController.modalEl && UpdatesController.modalEl.parentNode) {
      UpdatesController.modalEl.parentNode.removeChild(UpdatesController.modalEl);
    }
    UpdatesController.modalEl = null;
    UpdatesController.activeState = {
      phase: "idle",
      targetVersion: "",
      currentVersion: "",
      releasesPage: "https://github.com/Paxa/postbird/releases",
      statusText: "",
      progress: null,
      hidden: false,
    };
  }

  static ensureStatusSubscription() {
    if (UpdatesController.statusUnsubscribe) return;
    const rpc = typeof window !== "undefined" ? (window as any).__postbirdRpc : null;
    if (rpc && typeof rpc.onUpdateStatus === "function") {
      UpdatesController.statusUnsubscribe = rpc.onUpdateStatus((payload: UpdateStatusPayload) => {
        UpdatesController.handleStatusEvent(payload);
      });
    }
  }

  static handleStatusEvent(payload: UpdateStatusPayload) {
    if (!payload) return;
    const state = UpdatesController.activeState;
    if (state.phase === "idle") return;

    const { text, progress } = describeUpdateStatus(payload);
    state.statusText = text;
    state.progress = progress;
    if (typeof payload.bytesDownloaded === "number") {
      state.bytesDownloaded = payload.bytesDownloaded;
    }
    if (typeof payload.totalBytes === "number") {
      state.totalBytes = payload.totalBytes;
    }
    if (payload.status === "error") {
      state.phase = "error";
      state.errorMessage = payload.errorMessage || payload.message || "Update failed";
      state.hidden = false;
    } else if (
      payload.status === "applying" ||
      payload.status === "extracting" ||
      payload.status === "replacing-app" ||
      payload.status === "launching-new-version"
    ) {
      state.phase = "applying";
    }

    UpdatesController.renderProgressModal();
  }

  static showProgressModal() {
    UpdatesController.activeState.hidden = false;
    UpdatesController.renderProgressModal();
  }

  static hideProgressModal() {
    UpdatesController.activeState.hidden = true;
    if (UpdatesController.modalEl) {
      UpdatesController.modalEl.style.display = "none";
      UpdatesController.modalEl.setAttribute("data-hidden", "true");
    }
  }

  static closeProgressModal() {
    if (UpdatesController.modalEl && UpdatesController.modalEl.parentNode) {
      UpdatesController.modalEl.parentNode.removeChild(UpdatesController.modalEl);
    }
    UpdatesController.modalEl = null;
    if (UpdatesController.activeState.phase === "error" || UpdatesController.activeState.phase === "idle") {
      UpdatesController.resetState();
    } else {
      UpdatesController.activeState.hidden = true;
    }
  }

  static renderProgressModal() {
    if (typeof document === "undefined" || !document.body) return;
    const state = UpdatesController.activeState;
    if (state.phase === "idle") return;

    let modal = UpdatesController.modalEl;
    if (!modal || !modal.parentNode) {
      modal = document.createElement("div");
      modal.className = "update-progress-modal";
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-live", "polite");
      modal.setAttribute("data-update-progress-modal", "true");

      const titleEl = document.createElement("div");
      titleEl.className = "update-progress-title";
      titleEl.setAttribute("data-role", "title");

      const statusEl = document.createElement("div");
      statusEl.className = "update-progress-status";
      statusEl.setAttribute("data-role", "status");

      const barWrap = document.createElement("div");
      barWrap.className = "update-progress-bar";
      barWrap.setAttribute("data-role", "bar");

      const fillEl = document.createElement("div");
      fillEl.className = "update-progress-fill";
      fillEl.setAttribute("data-role", "fill");
      barWrap.appendChild(fillEl);

      const metaEl = document.createElement("div");
      metaEl.className = "update-progress-meta";
      metaEl.setAttribute("data-role", "meta");

      const actionsEl = document.createElement("div");
      actionsEl.className = "update-progress-actions";
      actionsEl.setAttribute("data-role", "actions");

      modal.appendChild(titleEl);
      modal.appendChild(statusEl);
      modal.appendChild(barWrap);
      modal.appendChild(metaEl);
      modal.appendChild(actionsEl);

      document.body.appendChild(modal);
      UpdatesController.modalEl = modal;
    }

    modal.setAttribute("data-phase", state.phase);
    modal.setAttribute("data-hidden", state.hidden ? "true" : "false");
    modal.style.display = state.hidden ? "none" : "block";

    const titleEl = modal.querySelector('[data-role="title"]') as HTMLElement;
    const statusEl = modal.querySelector('[data-role="status"]') as HTMLElement;
    const barEl = modal.querySelector('[data-role="bar"]') as HTMLElement;
    const fillEl = modal.querySelector('[data-role="fill"]') as HTMLElement;
    const metaEl = modal.querySelector('[data-role="meta"]') as HTMLElement;
    const actionsEl = modal.querySelector('[data-role="actions"]') as HTMLElement;

    const versionLabel = state.targetVersion ? `Postbird ${state.targetVersion}` : "Postbird";
    if (state.phase === "ready") {
      titleEl.textContent = `${versionLabel} is ready to install`;
    } else if (state.phase === "applying") {
      titleEl.textContent = `Installing ${versionLabel}`;
    } else if (state.phase === "error") {
      titleEl.textContent = "Update Failed";
    } else {
      titleEl.textContent = `Updating to ${versionLabel}`;
    }

    statusEl.textContent = state.phase === "error"
      ? (state.errorMessage || state.statusText || "Could not complete update.")
      : (state.statusText || "Please wait...");

    if (state.phase === "error") {
      barEl.style.display = "none";
    } else {
      barEl.style.display = "block";
      if (state.progress !== null) {
        fillEl.classList.remove("indeterminate");
        fillEl.style.width = `${state.progress}%`;
      } else {
        fillEl.classList.add("indeterminate");
        fillEl.style.width = "";
      }
    }

    if (state.phase === "downloading" && state.progress !== null) {
      const parts = [`${state.progress}%`];
      if (typeof state.bytesDownloaded === "number" && typeof state.totalBytes === "number" && state.totalBytes > 0) {
        parts.push(`${formatBytes(state.bytesDownloaded)} / ${formatBytes(state.totalBytes)}`);
      }
      metaEl.textContent = parts.join(" · ");
      metaEl.style.display = "block";
    } else if (state.phase === "ready") {
      metaEl.textContent = "Restart Postbird to finish applying the update.";
      metaEl.style.display = "block";
    } else {
      metaEl.textContent = "";
      metaEl.style.display = "none";
    }

    if (actionsEl.getAttribute("data-rendered-phase") !== state.phase) {
      actionsEl.setAttribute("data-rendered-phase", state.phase);
      actionsEl.innerHTML = "";
      if (state.phase === "downloading") {
        const bgBtn = document.createElement("button");
        bgBtn.type = "button";
        bgBtn.className = "update-btn";
        bgBtn.setAttribute("data-action", "background");
        bgBtn.textContent = "Run in Background";
        bgBtn.addEventListener("click", () => UpdatesController.hideProgressModal());
        actionsEl.appendChild(bgBtn);
      } else if (state.phase === "ready") {
        const laterBtn = document.createElement("button");
        laterBtn.type = "button";
        laterBtn.className = "update-btn";
        laterBtn.setAttribute("data-action", "later");
        laterBtn.textContent = "Later";
        laterBtn.addEventListener("click", () => UpdatesController.hideProgressModal());

        const applyBtn = document.createElement("button");
        applyBtn.type = "button";
        applyBtn.className = "update-btn primary";
        applyBtn.setAttribute("data-action", "apply");
        applyBtn.textContent = "Restart & Install";
        applyBtn.addEventListener("click", () => {
          UpdatesController.applyDownloadedUpdate();
        });

        actionsEl.appendChild(laterBtn);
        actionsEl.appendChild(applyBtn);
      } else if (state.phase === "applying") {
        const waitBtn = document.createElement("button");
        waitBtn.type = "button";
        waitBtn.className = "update-btn";
        waitBtn.disabled = true;
        waitBtn.textContent = "Restarting...";
        actionsEl.appendChild(waitBtn);
      } else if (state.phase === "error") {
        const closeBtn = document.createElement("button");
        closeBtn.type = "button";
        closeBtn.className = "update-btn";
        closeBtn.setAttribute("data-action", "close");
        closeBtn.textContent = "Close";
        closeBtn.addEventListener("click", () => UpdatesController.closeProgressModal());

        const dlBtn = document.createElement("button");
        dlBtn.type = "button";
        dlBtn.className = "update-btn primary";
        dlBtn.setAttribute("data-action", "open-releases");
        dlBtn.textContent = "Open Releases Page";
        dlBtn.addEventListener("click", () => {
          const url = UpdatesController.activeState.releasesPage;
          UpdatesController.closeProgressModal();
          electron.shell.openExternal(url);
        });

        actionsEl.appendChild(closeBtn);
        actionsEl.appendChild(dlBtn);
      }
    }
  }

  static async applyDownloadedUpdate() {
    const rpc = typeof window !== "undefined" ? (window as any).__postbirdRpc : null;
    const state = UpdatesController.activeState;
    if (state.phase === "applying") return;
    if (!rpc || typeof rpc.applyUpdate !== "function") {
      electron.shell.openExternal(state.releasesPage);
      UpdatesController.resetState();
      return;
    }

    state.phase = "applying";
    state.statusText = "Applying update and restarting...";
    state.progress = null;
    state.hidden = false;
    UpdatesController.renderProgressModal();

    try {
      const res = await rpc.applyUpdate();
      if (!res || !res.applied) {
        state.phase = "error";
        state.errorMessage = (res && res.error) || "Failed to apply update.";
        state.releasesPage = (res && res.fallbackUrl) || state.releasesPage;
        state.hidden = false;
        UpdatesController.renderProgressModal();
      } else {
        UpdatesController.resetState();
      }
    } catch (err: any) {
      console.error("[UpdatesController] Auto-update apply failed:", err);
      state.phase = "error";
      state.errorMessage = err?.message || "Failed to apply update.";
      state.hidden = false;
      UpdatesController.renderProgressModal();
    }
  }

  async checkUpdates (options?: UpdatesController_Options) {
    if (UpdatesController.isUpdateActive()) {
      UpdatesController.showProgressModal();
      return;
    }
    if (UpdatesController.activeState.phase === "error") {
      UpdatesController.closeProgressModal();
    }

    if (options && options.showLoading) {
      App.startLoading("Getting latest version info");
    }

    try {
      const rpc = typeof window !== "undefined" ? (window as any).__postbirdRpc : null;
      if (rpc && typeof rpc.checkForUpdates === "function") {
        const result = await rpc.checkForUpdates();
        if (options && options.showLoading) {
          App.stopLoading();
        }
        if (!result) return;

        if (result.managedByStore) {
          if (options && options.showAlreadyLatest) {
            this.showAlert("Updates for Postbird are managed by the App Store.");
          }
          return;
        }

        const current = result.currentVersion || this.currentVersion();
        if (result.updateAvailable && result.latestVersion) {
          this.showInstallDialog(result.latestVersion, current, result.publishedAt, {
            canAutoUpdate: Boolean(result.canAutoUpdate),
            releasesPage: result.releasesPage || this.releasesPage,
          });
        } else if (options && options.showAlreadyLatest) {
          this.showAlert(`You are using the latest version (${current})`);
        }
        return;
      }

      var release = await this.fetchLatestRelease();
      if (options && options.showLoading) {
        App.stopLoading();
      }

      if (release) {
        var current = this.currentVersion();
        var remoteVersion = release.tag_name;
        if (semver.gt(remoteVersion, current)) {
          this.showInstallDialog(remoteVersion, current, release.published_at, {
            canAutoUpdate: false,
            releasesPage: release.html_url || this.releasesPage,
          });
        } else if (options && options.showAlreadyLatest) {
          this.showAlert(`You are using the latest version (${current})`);
        }
      }
    } catch (err) {
      if (options && options.showLoading) {
        App.stopLoading();
      }
      console.error("[UpdatesController] Error checking updates:", err);
    }
  }

  showAlert (message: string) {
    if (typeof window !== "undefined" && window.alertify && typeof window.alertify.alert === "function") {
      window.alertify.alert(message);
    } else if (typeof $u !== "undefined" && typeof $u.alert === "function") {
      $u.alert(message);
    }
  }

  showInstallDialog (remoteVersion: string, current: string, date?: string | Date, opts?: InstallDialogOptions) {
    const hasDate = Boolean(date);
    const parsedDate = hasDate ? new Date(date as any) : null;
    const displayVersion = String(remoteVersion || "").replace(/^v/, "");
    const datePart = parsedDate && !isNaN(parsedDate.getTime())
      ? ` Released on ${strftime("%d %B %Y, %H:%M", parsedDate)}.`
      : "";
    const msg =
      `<div class="macos-alert-title">Postbird ${displayVersion} is available</div>` +
      `<div class="macos-alert-detail">You are currently using ${current}.${datePart}</div>`;
    const canAutoUpdate = Boolean(opts && opts.canAutoUpdate);
    const targetUrl = (opts && opts.releasesPage) || this.releasesPage;

    window.alertify.labels.ok = canAutoUpdate ? "Install & Restart" : "Install";
    window.alertify.confirm(msg, async (answer) => {
      window.alertify.labels.ok = "OK";
      if (!answer) return;

      const rpc = typeof window !== "undefined" ? (window as any).__postbirdRpc : null;
      if (canAutoUpdate && rpc && (typeof rpc.downloadUpdate === "function" || typeof rpc.installUpdate === "function")) {
        await this.startAutoUpdate(displayVersion, current, targetUrl);
      } else {
        electron.shell.openExternal(targetUrl);
      }
    }, 'grey-cancel-button');
  }

  async startAutoUpdate(displayVersion: string, current: string, targetUrl: string) {
    if (UpdatesController.isUpdateActive()) {
      UpdatesController.showProgressModal();
      return;
    }
    const rpc = typeof window !== "undefined" ? (window as any).__postbirdRpc : null;
    if (!rpc) {
      electron.shell.openExternal(targetUrl);
      return;
    }

    UpdatesController.ensureStatusSubscription();
    UpdatesController.activeState = {
      phase: "downloading",
      targetVersion: displayVersion,
      currentVersion: current,
      releasesPage: targetUrl,
      statusText: "Downloading update...",
      progress: null,
      hidden: false,
    };
    UpdatesController.renderProgressModal();

    if (typeof rpc.downloadUpdate === "function" && typeof rpc.applyUpdate === "function") {
      try {
        const res = await rpc.downloadUpdate();
        const state = UpdatesController.activeState;
        if (!res || !res.success || !res.updateReady) {
          state.phase = "error";
          state.errorMessage = (res && res.error) || "Update could not be downloaded.";
          state.releasesPage = (res && res.fallbackUrl) || targetUrl;
          state.hidden = false;
          UpdatesController.renderProgressModal();
          return;
        }

        state.phase = "ready";
        state.progress = 100;
        state.statusText = "Download completed. Ready to install.";

        if (!state.hidden) {
          await UpdatesController.applyDownloadedUpdate();
        } else {
          state.hidden = false;
          UpdatesController.renderProgressModal();
        }
      } catch (err: any) {
        console.error("[UpdatesController] Auto-update download failed:", err);
        const state = UpdatesController.activeState;
        state.phase = "error";
        state.errorMessage = err?.message || "Update download failed.";
        state.hidden = false;
        UpdatesController.renderProgressModal();
      }
      return;
    }

    // Legacy single-step fallback (e.g. older RPC mock)
    try {
      const res = await rpc.installUpdate();
      if (!res || !res.applied) {
        UpdatesController.resetState();
        electron.shell.openExternal((res && res.fallbackUrl) || targetUrl);
      } else {
        UpdatesController.resetState();
      }
    } catch (err) {
      UpdatesController.resetState();
      console.error("[UpdatesController] Auto-update install failed, opening releases page:", err);
      electron.shell.openExternal(targetUrl);
    }
  }

  async fetchLatestRelease () {
    try {
      const resp = await fetch(this.releasesUrl);
      const data = await resp.json();
      if (Array.isArray(data)) {
        return data.find((rel: any) => !rel.prerelease && !rel.draft) || null;
      }
      return null;
    } catch (err) {
      console.error("[UpdatesController] Error fetching releases:", err);
      return null;
    }
  }

  currentVersion () {
    return remote.app.getVersion();
  }
}

module.exports = UpdatesController;
(global as any).UpdatesController = UpdatesController;
