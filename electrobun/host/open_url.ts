export function isPostgresUrl(value: unknown): value is string {
  if (typeof value !== "string") return false;
  return /^postgres(?:ql)?:\/\//i.test(value.trim());
}

/**
 * Strips sensitive local-filesystem parameters (such as `ssh_key`) from
 * externally supplied postgres:// / postgresql:// URLs while preserving the
 * authority/path segment verbatim so unencoded password characters are intact.
 */
export function sanitizeIncomingPostgresUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  const qIdx = trimmed.indexOf("?");
  if (qIdx < 0) return trimmed;

  const base = trimmed.slice(0, qIdx);
  const query = trimmed.slice(qIdx + 1);
  if (!query) return base;

  const params = new URLSearchParams(query);
  let removed = false;
  for (const key of Array.from(params.keys())) {
    if (key.toLowerCase() === "ssh_key") {
      params.delete(key);
      removed = true;
    }
  }
  if (!removed) return trimmed;

  const nextQuery = params.toString();
  return nextQuery ? `${base}?${nextQuery}` : base;
}

export function extractPostgresUrlsFromArgv(argv: string[]): string[] {
  if (!Array.isArray(argv)) return [];
  const urls: string[] = [];
  for (const arg of argv.slice(1)) {
    if (isPostgresUrl(arg)) {
      urls.push(sanitizeIncomingPostgresUrl(arg));
    }
  }
  return urls;
}

export type OpenUrlManager = {
  handleIncomingUrl: (rawUrl: unknown) => boolean;
  consumePendingUrls: () => string[];
  getPendingCount: () => number;
  isWebviewReady: () => boolean;
};

export function createOpenUrlManager(options: {
  forwardToWebview: (url: string) => void;
}): OpenUrlManager {
  const pendingUrls: string[] = [];
  let webviewReady = false;

  return {
    handleIncomingUrl(rawUrl: unknown): boolean {
      if (!isPostgresUrl(rawUrl)) return false;
      const url = sanitizeIncomingPostgresUrl(rawUrl);
      if (webviewReady) {
        options.forwardToWebview(url);
      } else if (!pendingUrls.includes(url)) {
        pendingUrls.push(url);
      }
      return true;
    },

    consumePendingUrls(): string[] {
      webviewReady = true;
      return pendingUrls.splice(0, pendingUrls.length);
    },

    getPendingCount(): number {
      return pendingUrls.length;
    },

    isWebviewReady(): boolean {
      return webviewReady;
    },
  };
}
