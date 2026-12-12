import semver from "../../lib/semver";
import pkg from "../../package.json";
import type {
  UpdateApplyResponse,
  UpdateCheckResponse,
  UpdateDownloadResponse,
  UpdateInstallResponse,
  UpdateStatusPayload,
} from "./types";

export const RELEASES_API_URL = "https://api.github.com/repos/Paxa/postbird/releases";
export const RELEASES_PAGE_URL = "https://github.com/Paxa/postbird/releases";

export const APP_STORE_IDENTIFIER = "com.postbird.PostbirdApp";

export interface ElectrobunUpdaterLike {
  getLocalInfo(): Promise<{
    version: string;
    hash: string;
    baseUrl: string;
    channel: string;
    name: string;
    displayName?: string;
    identifier: string;
  }>;
  checkForUpdate(): Promise<{
    version: string;
    hash: string;
    updateAvailable: boolean;
    updateReady: boolean;
    error: string;
  }>;
  downloadUpdate(): Promise<void>;
  applyUpdate(): Promise<void>;
  updateInfo(): {
    version: string;
    hash: string;
    updateAvailable: boolean;
    updateReady: boolean;
    error: string;
  };
  onStatusChange?: (callback: ((entry: any) => void) | null) => void;
}

export interface UpdaterDependencies {
  updater?: ElectrobunUpdaterLike;
  fetchFn?: typeof fetch;
  currentVersion?: string;
  onBeforeApply?: () => Promise<void> | void;
  onStatus?: (payload: UpdateStatusPayload) => void;
  mockUpdate?: boolean | "error";
}

export function isMockUpdateEnabled(deps: UpdaterDependencies = {}): boolean | "error" {
  if (deps.mockUpdate !== undefined) return deps.mockUpdate;
  const raw = (process.env.POSTBIRD_MOCK_UPDATE || "").trim().toLowerCase();
  if (raw === "error") return "error";
  return raw === "1" || raw === "true";
}

export function formatUpdateStatusEntry(entry: any): UpdateStatusPayload {
  const details = entry?.details || {};
  return {
    status: String(entry?.status || "idle"),
    message: String(entry?.message || ""),
    progress: typeof details.progress === "number" ? details.progress : undefined,
    bytesDownloaded: typeof details.bytesDownloaded === "number" ? details.bytesDownloaded : undefined,
    totalBytes: typeof details.totalBytes === "number" ? details.totalBytes : undefined,
    errorMessage: typeof details.errorMessage === "string" ? details.errorMessage : undefined,
  };
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchLatestGithubRelease(fetchFn: typeof fetch = fetch): Promise<{
  tag_name: string;
  published_at?: string;
  html_url?: string;
} | null> {
  try {
    const resp = await fetchFn(RELEASES_API_URL, {
      headers: { Accept: "application/vnd.github+json" },
    });
    if (!resp.ok) return null;
    const data = await resp.json();
    if (Array.isArray(data)) {
      return data.find((rel: any) => !rel.prerelease && !rel.draft && rel.tag_name) || null;
    }
    return null;
  } catch (err) {
    console.error("[Host Updater] Error fetching GitHub releases:", err);
    return null;
  }
}

export function isStoreManaged(identifier?: string): boolean {
  return identifier === APP_STORE_IDENTIFIER;
}

export async function checkForUpdates(deps: UpdaterDependencies = {}): Promise<UpdateCheckResponse> {
  const { updater, fetchFn = fetch } = deps;
  let localVersion = deps.currentVersion || pkg.version || "0.9.1";
  let localChannel = "dev";
  let localBaseUrl = "";
  let localIdentifier = "";

  if (updater && typeof updater.getLocalInfo === "function") {
    try {
      const localInfo = await updater.getLocalInfo();
      if (localInfo?.version) localVersion = localInfo.version;
      if (localInfo?.channel) localChannel = localInfo.channel;
      if (localInfo?.baseUrl) localBaseUrl = localInfo.baseUrl;
      if (localInfo?.identifier) localIdentifier = localInfo.identifier;
    } catch {}
  }

  if (isMockUpdateEnabled(deps)) {
    return {
      currentVersion: localVersion,
      latestVersion: "9.9.9-mock",
      publishedAt: new Date().toISOString(),
      updateAvailable: true,
      updateReady: false,
      canAutoUpdate: true,
      releasesPage: RELEASES_PAGE_URL,
    };
  }

  if (isStoreManaged(localIdentifier)) {
    return {
      currentVersion: localVersion,
      latestVersion: localVersion,
      updateAvailable: false,
      updateReady: false,
      canAutoUpdate: false,
      managedByStore: true,
      releasesPage: RELEASES_PAGE_URL,
    };
  }

  // Use Electrobun native Updater when running a packaged build with a configured baseUrl
  if (
    updater &&
    typeof updater.checkForUpdate === "function" &&
    localChannel !== "dev" &&
    Boolean(localBaseUrl)
  ) {
    try {
      const info = await updater.checkForUpdate();
      if (!info.error) {
        let publishedAt: string | undefined;
        let releasesPage = RELEASES_PAGE_URL;
        if (info.updateAvailable) {
          const ghRelease = await fetchLatestGithubRelease(fetchFn);
          if (ghRelease?.published_at) publishedAt = ghRelease.published_at;
          if (ghRelease?.html_url) releasesPage = ghRelease.html_url;
        }
        return {
          currentVersion: localVersion,
          latestVersion: info.version || localVersion,
          publishedAt,
          updateAvailable: Boolean(info.updateAvailable),
          updateReady: Boolean(info.updateReady),
          canAutoUpdate: true,
          releasesPage,
        };
      }
    } catch (err) {
      console.warn("[Host Updater] Native checkForUpdate failed, falling back to GitHub Releases API:", err);
    }
  }

  // Fallback to GitHub Releases API (e.g. in dev channel or when update.json is not on the release)
  const release = await fetchLatestGithubRelease(fetchFn);
  if (!release) {
    return {
      currentVersion: localVersion,
      latestVersion: localVersion,
      updateAvailable: false,
      updateReady: false,
      canAutoUpdate: false,
      releasesPage: RELEASES_PAGE_URL,
      error: "Failed to fetch release information from GitHub",
    };
  }

  const updateAvailable = semver.gt(release.tag_name, localVersion);
  return {
    currentVersion: localVersion,
    latestVersion: release.tag_name,
    publishedAt: release.published_at,
    updateAvailable,
    updateReady: false,
    canAutoUpdate: false,
    releasesPage: release.html_url || RELEASES_PAGE_URL,
  };
}

export async function downloadUpdate(deps: UpdaterDependencies = {}): Promise<UpdateDownloadResponse> {
  const { updater, onStatus } = deps;
  const mockMode = isMockUpdateEnabled(deps);
  if (mockMode) {
    const totalBytes = 48 * 1024 * 1024;
    const steps: Array<{ delay: number; payload: UpdateStatusPayload }> = [
      { delay: 250, payload: { status: "download-starting", message: "Starting update download..." } },
      { delay: 300, payload: { status: "downloading-full-bundle", message: "Downloading update package..." } },
      { delay: 450, payload: { status: "download-progress", message: "Downloading update...", progress: 12, bytesDownloaded: Math.round(totalBytes * 0.12), totalBytes } },
      { delay: 500, payload: { status: "download-progress", message: "Downloading update...", progress: 28, bytesDownloaded: Math.round(totalBytes * 0.28), totalBytes } },
      { delay: 500, payload: { status: "download-progress", message: "Downloading update...", progress: 47, bytesDownloaded: Math.round(totalBytes * 0.47), totalBytes } },
    ];

    if (mockMode === "error") {
      for (const step of steps.slice(0, 4)) {
        await sleep(step.delay);
        onStatus?.(step.payload);
      }
      await sleep(350);
      onStatus?.({
        status: "error",
        message: "Mock download failed",
        errorMessage: "Simulated network error during update download",
      });
      return {
        success: false,
        updateReady: false,
        fallbackUrl: RELEASES_PAGE_URL,
        error: "Simulated network error during update download",
      };
    }

    steps.push(
      { delay: 550, payload: { status: "download-progress", message: "Downloading update...", progress: 68, bytesDownloaded: Math.round(totalBytes * 0.68), totalBytes } },
      { delay: 550, payload: { status: "download-progress", message: "Downloading update...", progress: 86, bytesDownloaded: Math.round(totalBytes * 0.86), totalBytes } },
      { delay: 450, payload: { status: "download-progress", message: "Downloading update...", progress: 99, bytesDownloaded: Math.round(totalBytes * 0.99), totalBytes } },
      { delay: 650, payload: { status: "decompressing", message: "Extracting update package..." } },
      { delay: 350, payload: { status: "download-complete", message: "Update ready to install", progress: 100, bytesDownloaded: totalBytes, totalBytes } },
    );

    for (const step of steps) {
      await sleep(step.delay);
      onStatus?.(step.payload);
    }

    return {
      success: true,
      updateReady: true,
    };
  }

  if (updater && typeof updater.getLocalInfo === "function") {
    try {
      const info = await updater.getLocalInfo();
      if (isStoreManaged(info?.identifier)) {
        return { success: false, updateReady: false, error: "Updates are managed by the App Store" };
      }
    } catch {}
  }

  if (!updater || typeof updater.downloadUpdate !== "function") {
    return {
      success: false,
      updateReady: false,
      fallbackUrl: RELEASES_PAGE_URL,
      error: "Native auto-updater is not available in this build",
    };
  }

  try {
    await updater.downloadUpdate();
    const stateAfterDownload = updater.updateInfo();
    if (stateAfterDownload.error || !stateAfterDownload.updateReady) {
      return {
        success: false,
        updateReady: false,
        fallbackUrl: RELEASES_PAGE_URL,
        error: stateAfterDownload.error || "Update bundle could not be prepared",
      };
    }

    return {
      success: true,
      updateReady: true,
    };
  } catch (err: any) {
    return {
      success: false,
      updateReady: false,
      fallbackUrl: RELEASES_PAGE_URL,
      error: err?.message || String(err),
    };
  }
}

export async function applyUpdate(deps: UpdaterDependencies = {}): Promise<UpdateApplyResponse> {
  const { updater, onBeforeApply, onStatus } = deps;
  if (isMockUpdateEnabled(deps)) {
    onStatus?.({ status: "applying", message: "Applying update..." });
    await sleep(450);
    onStatus?.({ status: "replacing-app", message: "Replacing application bundle..." });
    await sleep(450);
    onStatus?.({ status: "launching-new-version", message: "Restarting Postbird (mock)..." });
    await sleep(350);
    onStatus?.({ status: "complete", message: "Mock update complete" });
    return {
      success: true,
      applied: true,
    };
  }

  if (updater && typeof updater.getLocalInfo === "function") {
    try {
      const info = await updater.getLocalInfo();
      if (isStoreManaged(info?.identifier)) {
        return { success: false, applied: false, error: "Updates are managed by the App Store" };
      }
    } catch {}
  }

  if (!updater || typeof updater.applyUpdate !== "function") {
    return {
      success: false,
      applied: false,
      fallbackUrl: RELEASES_PAGE_URL,
      error: "Native auto-updater is not available in this build",
    };
  }

  try {
    if (onBeforeApply) {
      await onBeforeApply();
    }

    await updater.applyUpdate();
    const stateAfterApply = updater.updateInfo();
    if (stateAfterApply.error) {
      return {
        success: false,
        applied: false,
        fallbackUrl: RELEASES_PAGE_URL,
        error: stateAfterApply.error,
      };
    }

    return {
      success: true,
      applied: true,
    };
  } catch (err: any) {
    return {
      success: false,
      applied: false,
      fallbackUrl: RELEASES_PAGE_URL,
      error: err?.message || String(err),
    };
  }
}

export async function installUpdate(deps: UpdaterDependencies = {}): Promise<UpdateInstallResponse> {
  const downloadRes = await downloadUpdate(deps);
  if (!downloadRes.success || !downloadRes.updateReady) {
    return {
      success: false,
      applied: false,
      fallbackUrl: downloadRes.fallbackUrl,
      error: downloadRes.error,
    };
  }
  return applyUpdate(deps);
}
