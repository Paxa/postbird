(() => {
  const REPO = "Paxa/postbird";
  const FALLBACK_VERSION = "v0.9.3";
  const ACTIONS_PAGE = `https://github.com/${REPO}/actions/workflows/build.yml?query=branch%3Amaster+is%3Asuccess`;
  const STATS_CACHE_KEY = "postbird_gh_stats_v4";
  const STATS_TTL_MS = 5 * 60 * 1000; // 5 minutes

  const ASSETS = {
    "macos-arm64": {
      file: "Postbird-macos-arm64.dmg",
      label: "Download for macOS",
      detail: "Apple Silicon · .dmg",
      altLabel: "Intel Mac (.dmg)",
      altKey: "macos-x64",
    },
    "macos-x64": {
      file: "Postbird-macos-x64.dmg",
      label: "Download for macOS (Intel)",
      detail: "x86_64 · .dmg",
      altLabel: "Apple Silicon (.dmg)",
      altKey: "macos-arm64",
    },
    "windows-x64": {
      file: "Postbird-windows-x64.zip",
      label: "Download for Windows",
      detail: "64-bit · .zip",
    },
    "linux-x64": {
      file: "Postbird-linux-x64.AppImage",
      label: "Download for Linux",
      detail: "x86_64 · .AppImage",
      altLabel: ".deb package",
      altKey: "linux-x64-deb",
    },
    "linux-x64-deb": {
      file: "Postbird-linux-x64.deb",
      label: "Download for Linux (.deb)",
      detail: "x86_64 · Debian / Ubuntu",
    },
    "linux-arm64": {
      file: "Postbird-linux-arm64.AppImage",
      label: "Download for Linux (ARM64)",
      detail: "ARM64 · .AppImage",
      altLabel: ".deb package",
      altKey: "linux-arm64-deb",
    },
    "linux-arm64-deb": {
      file: "Postbird-linux-arm64.deb",
      label: "Download for Linux ARM64 (.deb)",
      detail: "ARM64 · Debian / Ubuntu",
    },
  };

  function formatCompact(n) {
    if (typeof n !== "number" || !Number.isFinite(n)) return "";
    if (n >= 100000) return `${Math.round(n / 1000)}k+`;
    if (n >= 1000) return `${(n / 1000).toFixed(1).replace(/\.0$/, "")}k`;
    return n.toLocaleString();
  }

  function formatBytes(bytes) {
    if (!bytes) return "";
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  function formatDate(isoString) {
    if (!isoString) return "";
    const date = new Date(isoString);
    if (Number.isNaN(date.getTime())) return "";
    return date.toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  }

  /* Safely render inline markdown (**bold** and `code`) into DOM nodes */
  function appendInlineMarkdown(parent, text) {
    const tokenRe = /(\*\*[^*]+\*\*|`[^`]+`)/g;
    let last = 0;
    let match;
    while ((match = tokenRe.exec(text)) !== null) {
      if (match.index > last) {
        parent.appendChild(document.createTextNode(text.slice(last, match.index)));
      }
      const token = match[0];
      if (token.startsWith("**")) {
        const strong = document.createElement("strong");
        appendInlineMarkdown(strong, token.slice(2, -2));
        parent.appendChild(strong);
      } else if (token.startsWith("`")) {
        const code = document.createElement("code");
        code.textContent = token.slice(1, -1);
        parent.appendChild(code);
      }
      last = tokenRe.lastIndex;
    }
    if (last < text.length) {
      parent.appendChild(document.createTextNode(text.slice(last)));
    }
  }

  function parseReleaseBullets(body) {
    if (!body) return [];
    const lines = body.replace(/\r\n/g, "\n").split("\n");
    const bullets = [];
    for (const raw of lines) {
      const line = raw.trim();
      if (/^#{1,3}\s+downloads\b/i.test(line)) break;
      const m = line.match(/^[-*]\s+(.+)$/);
      if (m) bullets.push(m[1].trim());
    }
    return bullets;
  }

  /* Theme toggle + screenshot dark/light sync */
  function syncPicturesForTheme(theme) {
    document.querySelectorAll("picture source[data-dark-src]").forEach((source) => {
      if (theme === "dark") {
        source.media = "all";
      } else if (theme === "light") {
        source.media = "not all";
      } else {
        source.media = "(prefers-color-scheme: dark)";
      }
    });
  }

  function initThemeToggle() {
    const root = document.documentElement;
    const btn = document.getElementById("theme-toggle");
    const mql = window.matchMedia("(prefers-color-scheme: dark)");

    const saved = localStorage.getItem("postbird_theme");
    if (saved === "light" || saved === "dark") {
      root.setAttribute("data-theme", saved);
      syncPicturesForTheme(saved);
    }

    function isCurrentlyDark() {
      const explicit = root.getAttribute("data-theme");
      if (explicit === "dark") return true;
      if (explicit === "light") return false;
      return mql.matches;
    }

    function updateButtonLabel() {
      if (!btn) return;
      const next = isCurrentlyDark() ? "light" : "dark";
      btn.setAttribute("aria-label", `Switch to ${next} mode`);
      btn.setAttribute("title", `Switch to ${next} mode`);
    }

    updateButtonLabel();
    mql.addEventListener("change", updateButtonLabel);

    if (btn) {
      btn.addEventListener("click", () => {
        const next = isCurrentlyDark() ? "light" : "dark";
        root.setAttribute("data-theme", next);
        localStorage.setItem("postbird_theme", next);
        syncPicturesForTheme(next);
        updateButtonLabel();
      });
    }
  }

  /* OS detection */
  async function detectPlatform() {
    let platform = "";
    let arch = "";

    if (navigator.userAgentData) {
      platform = (navigator.userAgentData.platform || "").toLowerCase();
      try {
        const high = await navigator.userAgentData.getHighEntropyValues(["architecture"]);
        arch = (high.architecture || "").toLowerCase();
      } catch {
        // Ignore
      }
    }

    const ua = (navigator.userAgent || "").toLowerCase();
    const legacyPlatform = (navigator.platform || "").toLowerCase();
    const combined = `${platform} ${ua} ${legacyPlatform}`;

    if (/iphone|ipad|ipod|android/.test(combined)) {
      return null;
    }

    const isArm = /arm|aarch64/.test(arch) || /arm64|aarch64/.test(ua);
    const isX86 = /x86|amd64|x64/.test(arch);

    if (/mac/.test(platform) || /macintosh|mac os x|macintel|macppc/.test(combined)) {
      return isX86 && !isArm ? "macos-x64" : "macos-arm64";
    }

    if (/win/.test(platform) || /windows|win32|win64/.test(combined)) {
      return "windows-x64";
    }

    if (/linux|x11/.test(combined)) {
      return isArm ? "linux-arm64" : "linux-x64";
    }

    return null;
  }

  function downloadUrl(file, releaseAssetsMap) {
    const entry = releaseAssetsMap && releaseAssetsMap[file];
    if (entry && entry.url) {
      return entry.url;
    }
    return `https://github.com/${REPO}/releases/latest/download/${file}`;
  }

  function applyReleaseToPage(release, detectedKey) {
    const version = (release && release.version) || FALLBACK_VERSION;
    const assetsMap = (release && release.assetsMap) || null;

    document.querySelectorAll("[data-release-version]").forEach((el) => {
      el.textContent = version;
    });

    document.querySelectorAll("[data-asset]").forEach((el) => {
      const file = el.getAttribute("data-asset");
      if (file) {
        el.setAttribute("href", downloadUrl(file, assetsMap));
      }
    });

    document.querySelectorAll("[data-asset-size]").forEach((el) => {
      const file = el.getAttribute("data-asset-size");
      const entry = file && assetsMap && assetsMap[file];
      if (entry && entry.size) {
        el.textContent = formatBytes(entry.size);
      }
    });

    if (release && release.publishedAt) {
      const dateEl = document.getElementById("release-date");
      if (dateEl) dateEl.textContent = `Published ${formatDate(release.publishedAt)}`;
    }

    if (release && release.htmlUrl) {
      const linkEl = document.getElementById("release-link");
      if (linkEl) linkEl.href = release.htmlUrl;
    }

    if (release && Array.isArray(release.notes) && release.notes.length) {
      const list = document.getElementById("release-notes-list");
      if (list) {
        list.textContent = "";
        for (const item of release.notes) {
          const li = document.createElement("li");
          appendInlineMarkdown(li, item);
          list.appendChild(li);
        }
      }
    }

    const primaryBtn = document.getElementById("primary-download");
    const primaryLabel = document.getElementById("primary-download-label");
    const primarySize = document.getElementById("primary-download-size");
    const primaryDetail = document.getElementById("primary-download-detail");
    const altLink = document.getElementById("primary-download-alt");

    if (!primaryBtn || !primaryLabel || !primaryDetail) return;

    const spec = detectedKey ? ASSETS[detectedKey] : null;
    if (spec) {
      primaryBtn.href = downloadUrl(spec.file, assetsMap);
      primaryLabel.textContent = spec.label;
      primaryDetail.textContent = `${version} · ${spec.detail}`;

      const entry = assetsMap && assetsMap[spec.file];
      if (primarySize) {
        if (entry && entry.size) {
          primarySize.textContent = formatBytes(entry.size);
          primarySize.hidden = false;
        } else {
          primarySize.hidden = true;
        }
      }

      if (altLink && spec.altKey && ASSETS[spec.altKey]) {
        altLink.href = downloadUrl(ASSETS[spec.altKey].file, assetsMap);
        altLink.textContent = spec.altLabel;
        altLink.hidden = false;
      }
    } else {
      primaryBtn.href = "#downloads";
      primaryLabel.textContent = `Download Postbird ${version}`;
      primaryDetail.textContent = "macOS · Windows · Linux";
      if (primarySize) primarySize.hidden = true;
    }
  }

  function applyStats(stars, downloads) {
    if (typeof stars === "number" && stars > 0) {
      const compact = formatCompact(stars);
      document.querySelectorAll("[data-gh-stars]").forEach((el) => {
        el.textContent = compact;
        el.setAttribute("title", `${stars.toLocaleString()} GitHub stars`);
      });
    }
    if (typeof downloads === "number" && downloads > 0) {
      const compact = formatCompact(downloads);
      document.querySelectorAll("[data-gh-downloads]").forEach((el) => {
        el.textContent = compact;
        el.setAttribute("title", `${downloads.toLocaleString()} total release downloads`);
      });
    }
  }

  async function initReleaseAndStats() {
    const detectedKey = await detectPlatform();
    applyReleaseToPage(null, detectedKey);

    try {
      const cached = JSON.parse(localStorage.getItem(STATS_CACHE_KEY) || "null");
      if (cached && Date.now() - cached.ts < STATS_TTL_MS) {
        applyStats(cached.stars, cached.downloads);
        if (cached.release) {
          applyReleaseToPage(cached.release, detectedKey);
        }
        return;
      }
    } catch {
      // Ignore invalid cache
    }

    const headers = { Accept: "application/vnd.github+json" };
    let stars = null;
    let downloads = null;
    let release = null;

    await Promise.all([
      fetch(`https://api.github.com/repos/${REPO}`, { headers })
        .then((r) => (r.ok ? r.json() : null))
        .then((repo) => {
          if (repo && typeof repo.stargazers_count === "number") {
            stars = repo.stargazers_count;
          }
        })
        .catch(() => {}),
      fetch(`https://api.github.com/repos/${REPO}/releases?per_page=100`, { headers })
        .then((r) => (r.ok ? r.json() : null))
        .then((releases) => {
          if (!Array.isArray(releases) || !releases.length) return;
          const latest = releases.find((r) => !r.draft && !r.prerelease) || releases[0];
          if (latest && latest.tag_name) {
            const assetsMap = {};
            for (const asset of latest.assets || []) {
              if (asset.name && asset.browser_download_url) {
                assetsMap[asset.name] = {
                  url: asset.browser_download_url,
                  size: asset.size || 0,
                };
              }
            }
            release = {
              version: latest.tag_name,
              publishedAt: latest.published_at || "",
              htmlUrl: latest.html_url || "",
              notes: parseReleaseBullets(latest.body || ""),
              assetsMap,
            };
          }
          let total = 0;
          for (const rel of releases) {
            for (const asset of rel.assets || []) {
              if (!/update\.json$|\.patch$|\.tar\.zst$/i.test(asset.name || "")) {
                total += asset.download_count || 0;
              }
            }
          }
          if (total > 0) downloads = total;
        })
        .catch(() => {}),
    ]);

    applyReleaseToPage(release, detectedKey);
    applyStats(stars, downloads);

    if (stars || downloads || release) {
      try {
        localStorage.setItem(
          STATS_CACHE_KEY,
          JSON.stringify({ ts: Date.now(), stars, downloads, release })
        );
      } catch {
        // Ignore quota errors
      }
    }
  }

  async function initNightly() {
    const shaEl = document.getElementById("nightly-sha");
    const dateEl = document.getElementById("nightly-date");
    const msgEl = document.getElementById("nightly-msg");
    const runLinkEl = document.getElementById("nightly-run-link");
    const itemLinks = document.querySelectorAll("[data-nightly-artifact]");

    try {
      const runRes = await fetch(
        `https://api.github.com/repos/${REPO}/actions/workflows/build.yml/runs?branch=master&status=success&per_page=1`,
        { headers: { Accept: "application/vnd.github+json" } }
      );
      if (!runRes.ok) return;
      const runData = await runRes.json();
      const run = runData.workflow_runs && runData.workflow_runs[0];
      if (!run) return;

      const shortSha = (run.head_sha || "").slice(0, 7);
      const firstLine = ((run.head_commit && run.head_commit.message) || "").split("\n")[0];
      const runArtifactsUrl = `${run.html_url}#artifacts`;

      if (shaEl && shortSha) {
        shaEl.textContent = shortSha;
        shaEl.href = `https://github.com/${REPO}/commit/${run.head_sha}`;
      }
      if (dateEl && run.updated_at) {
        dateEl.textContent = ` · Built ${formatDate(run.updated_at)}`;
      }
      if (msgEl && firstLine) {
        msgEl.textContent = ` · ${firstLine}`;
      }
      if (runLinkEl) {
        runLinkEl.href = runArtifactsUrl;
      }

      itemLinks.forEach((el) => {
        el.href = runArtifactsUrl;
      });

      const artRes = await fetch(
        `https://api.github.com/repos/${REPO}/actions/runs/${run.id}/artifacts`,
        { headers: { Accept: "application/vnd.github+json" } }
      );
      if (!artRes.ok) return;
      const artData = await artRes.json();
      if (!Array.isArray(artData.artifacts)) return;

      const byName = {};
      for (const art of artData.artifacts) {
        if (art.name && !art.expired) {
          byName[art.name] = art;
        }
      }

      itemLinks.forEach((el) => {
        const name = el.getAttribute("data-nightly-artifact");
        const art = name && byName[name];
        if (art) {
          el.href = `https://github.com/${REPO}/actions/runs/${run.id}/artifacts/${art.id}`;
          const sizeCell = document.querySelector(`[data-nightly-size="${name}"]`);
          if (sizeCell && art.size_in_bytes) {
            sizeCell.textContent = formatBytes(art.size_in_bytes);
          }
        }
      });
    } catch {
      if (runLinkEl) runLinkEl.href = ACTIONS_PAGE;
    }
  }

  function initTabs() {
    const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
    const panels = Array.from(document.querySelectorAll('[role="tabpanel"]'));
    if (!tabs.length) return;

    function activate(tab, focusTab = false) {
      const targetId = tab.getAttribute("aria-controls");
      tabs.forEach((t) => {
        const selected = t === tab;
        t.setAttribute("aria-selected", String(selected));
        t.tabIndex = selected ? 0 : -1;
      });
      panels.forEach((p) => {
        p.hidden = p.id !== targetId;
      });
      if (focusTab) tab.focus();
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => activate(tab));
      tab.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          activate(tabs[(index + 1) % tabs.length], true);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          activate(tabs[(index - 1 + tabs.length) % tabs.length], true);
        } else if (e.key === "Home") {
          e.preventDefault();
          activate(tabs[0], true);
        } else if (e.key === "End") {
          e.preventDefault();
          activate(tabs[tabs.length - 1], true);
        }
      });
    });
  }

  function initCopyButtons() {
    document.querySelectorAll("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const text = btn.getAttribute("data-copy");
        if (!text) return;
        try {
          await navigator.clipboard.writeText(text);
          const original = btn.textContent;
          btn.textContent = "Copied";
          setTimeout(() => {
            btn.textContent = original;
          }, 1600);
        } catch {
          // Clipboard unavailable
        }
      });
    });
  }

  initThemeToggle();
  initTabs();
  initCopyButtons();
  initReleaseAndStats();
  initNightly();
})();
