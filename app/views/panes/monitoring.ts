class Monitoring extends PaneBase {

  model: any;
  isLive: boolean;
  pollTimer: any;
  pollInterval: number = 3000;

  // Rolling history for charts
  qpsHistory: number[] = [];
  latencyHistory: number[] = [];
  prevXact: number | null = null;
  prevSampleTime: number | null = null;

  // Section states
  expandedSections: { [key: string]: boolean } = {
    overview: true,
    queries: false,
    storage: false,
    vacuum: false,
    replication: false,
    slow_queries: false,
    indexes: false
  };

  sectionSummaries: { [key: string]: string } = {
    overview: '',
    queries: '',
    storage: '',
    vacuum: '',
    replication: '',
    slow_queries: '',
    indexes: ''
  };

  // Section data caches
  overviewData: any = null;
  queriesData: any = null;
  storageData: any = null;
  vacuumData: any = null;
  replicationData: any = null;
  slowQueryData: any = null;
  indexesData: any = null;

  private tabChangeListenerBound: boolean = false;

  constructor(view: DbScreenView) {
    super(view);
    this.model = new (Model as any).Monitor(this.handler.connection);
    this.isLive = localStorage.getItem('postbird:monitor:live') !== 'false';

    try {
      const saved = localStorage.getItem('postbird:monitor:sections');
      if (saved) {
        this.expandedSections = Object.assign(this.expandedSections, JSON.parse(saved));
      }
    } catch (e) {}

    // Prepopulate rolling history with zeros
    for (let i = 0; i < 30; i++) {
      this.qpsHistory.push(0);
      this.latencyHistory.push(0);
    }

    if (!this.tabChangeListenerBound) {
      App.on('dbtab.changed', (tab: string) => {
        if (tab === 'monitoring') {
          if (this.isLive) this.startPolling();
        } else {
          this.stopPolling();
        }
      });
      this.tabChangeListenerBound = true;
    }
  }

  async renderTab() {
    this.model = new (Model as any).Monitor(this.handler.connection);

    // Initial render of template shell
    this.renderViewToPane('monitoring', 'monitoring_tab', {
      isLive: this.isLive,
      expandedSections: this.expandedSections,
      sectionSummaries: this.sectionSummaries,
      overviewData: this.overviewData,
      storageData: this.storageData,
      vacuumData: this.vacuumData,
      replicationData: this.replicationData,
      slowQueryData: this.slowQueryData,
      indexesData: this.indexesData,
      qpsChartSvg: (Sparkline as any).renderSvg(this.qpsHistory, { strokeColor: '#007aff', unit: ' qps' }),
      latencyChartSvg: (Sparkline as any).renderSvg(this.latencyHistory, { strokeColor: '#ff9500', unit: ' ms' })
    });

    this.bindDomEvents();

    // Fetch initial data
    await this.fetchOverview();

    // Check replication to show or hide the section
    this.fetchReplication(true);

    // If non-overview sections were saved as expanded, load them too
    if (this.expandedSections.queries && !this.queriesData) this.fetchQueries();
    if (this.expandedSections.storage && !this.storageData) this.fetchStorage();
    if (this.expandedSections.vacuum && !this.vacuumData) this.fetchVacuum();
    if (this.expandedSections.slow_queries && !this.slowQueryData) this.fetchSlowQueries();
    if (this.expandedSections.indexes && !this.indexesData) this.fetchIndexes();

    if (this.isLive) {
      this.startPolling();
    }
  }

  bindDomEvents() {
    // 1. Live monitoring toggle
    this.content.find('.btn-toggle-live').on('click', (e: any) => {
      e.preventDefault();
      this.toggleLive();
    });

    // 2. Global refresh
    this.content.find('.btn-global-refresh').on('click', (e: any) => {
      e.preventDefault();
      this.refreshAll();
    });

    // 3. Section disclosure headers
    this.content.find('.monitor-section-header').on('click', (e: any) => {
      // Don't trigger expand/collapse if clicking an action button inside the header
      if ($u(e.target).closest('.section-actions').length > 0) return;
      const section = $u(e.currentTarget).closest('.monitor-section').attr('data-section');
      if (section) this.toggleSection(section);
    });

    // 4. Section-specific refresh buttons
    this.content.find('.btn-section-refresh').on('click', (e: any) => {
      e.preventDefault();
      e.stopPropagation();
      const section = $u(e.currentTarget).closest('.monitor-section').attr('data-section');
      if (section) this.refreshSection(section);
    });

    // 5. Query action buttons (View SQL / Cancel / Terminate)
    this.content.on('click', '.btn-view-query, .active-queries-table .query-cell', (e: any) => {
      e.preventDefault();
      const tr = $u(e.currentTarget).closest('tr');
      const pid = parseInt($u(e.currentTarget).attr('data-pid') || tr.attr('data-pid'), 10);
      const queryObj = (this.queriesData || []).find((q: any) => q.pid === pid);
      if (queryObj && queryObj.query) {
        const clientDesc = [queryObj.application_name, queryObj.client_addr].filter(Boolean).join(' • ') || 'Active Query';
        new (Dialog as any).ShowSql(`Running Query (PID ${queryObj.pid} • ${clientDesc})`, queryObj.query);
      }
    });

    this.content.on('click', '.btn-cancel-query', (e: any) => {
      const pid = parseInt($u(e.currentTarget).attr('data-pid'), 10);
      if (pid) this.cancelQuery(pid);
    });

    this.content.on('click', '.btn-terminate-query', (e: any) => {
      const pid = parseInt($u(e.currentTarget).attr('data-pid'), 10);
      if (pid) this.terminateQuery(pid);
    });

    // 6. Slow query actions (View SQL modal & refresh)
    this.content.on('click', '.btn-view-slow-query, .slow-queries-table .query-cell', (e: any) => {
      e.preventDefault();
      const tr = $u(e.currentTarget).closest('tr');
      const idx = parseInt($u(e.currentTarget).attr('data-index') || tr.attr('data-index'), 10);
      const queryObj = this.slowQueryData?.queries?.[idx];
      if (queryObj && queryObj.query) {
        const targetTable = queryObj.target_table || (global as any).ViewHelpers.extractTargetTable(queryObj.query);
        const avgStr = queryObj.avg_time_pretty || (global as any).ViewHelpers.formatDurationMs(queryObj.avg_time_ms);
        const title = `Slow Query (${targetTable !== '-' ? targetTable + ' • ' : ''}Avg: ${avgStr})`;
        new (Dialog as any).ShowSql(title, queryObj.query);
      }
    });

    this.content.on('click', '.btn-refresh-slow-queries', (e: any) => {
      e.preventDefault();
      this.fetchSlowQueries();
    });

    // 7. Install pg_stat_statements button
    this.content.on('click', '.btn-install-statements', async (e: any) => {
      e.preventDefault();
      try {
        App.startLoading('Enabling pg_stat_statements extension...');
        await this.handler.connection.q('CREATE EXTENSION IF NOT EXISTS pg_stat_statements;');
        $u.alert('Enabled pg_stat_statements extension', { info: 'info' });
        await this.fetchSlowQueries();
      } catch (err: any) {
        $u.alertError('Cannot enable extension', { detail: err.toString() });
      } finally {
        App.stopLoading();
      }
    });

    // 8. Index optimization actions
    this.content.on('click', '.btn-refresh-indexes', (e: any) => {
      e.preventDefault();
      this.fetchIndexes();
    });

    this.content.on('click', '.btn-banner-jump', (e: any) => {
      e.preventDefault();
      const sec = this.content.find('.monitor-section[data-section="indexes"]');
      if (sec.length) {
        if (!sec.hasClass('expanded')) {
          this.toggleSection('indexes');
        } else if (!this.indexesData) {
          this.fetchIndexes();
        }
        sec[0].scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });

    this.content.on('click', '.btn-copy-reindex-index', (e: any) => {
      e.preventDefault();
      const sql = $u(e.currentTarget).attr('data-sql');
      if (sql) {
        require('../../../lib/format_util').copyWithFeedback(sql, e.currentTarget as HTMLElement, 'Copied!');
      }
    });

    this.content.on('click', '.btn-open-index-table', (e: any) => {
      e.preventDefault();
      const schema = $u(e.currentTarget).attr('data-schema') || 'public';
      const table = $u(e.currentTarget).attr('data-table');
      if (table && this.handler && (this.handler as any).tableSelected) {
        (this.handler as any).tableSelected(schema, table, 'structure');
      }
    });

    this.content.on('click', '.btn-copy-drop-index', (e: any) => {
      e.preventDefault();
      const sql = $u(e.currentTarget).attr('data-sql');
      if (sql) {
        require('../../../lib/format_util').copyWithFeedback(sql, e.currentTarget as HTMLElement, 'Copied!');
      }
    });

    this.content.on('click', '.btn-copy-repack-table', (e: any) => {
      e.preventDefault();
      const sql = e.currentTarget?.getAttribute('data-sql');
      if (sql) {
        require('../../../lib/format_util').copyWithFeedback(sql, e.currentTarget as HTMLElement, 'Copied!');
      }
    });

    this.content.on('click', '.btn-run-repack-table', (e: any) => {
      e.preventDefault();
      const schema = e.currentTarget?.getAttribute('data-schema') || 'public';
      const table = e.currentTarget?.getAttribute('data-table');
      if (table && this.view && typeof (this.view as any).repackTable === 'function') {
        (this.view as any).repackTable(schema, table);
      }
    });
  }

  toggleLive() {
    this.isLive = !this.isLive;
    localStorage.setItem('postbird:monitor:live', String(this.isLive));

    const btn = this.content.find('.btn-toggle-live');
    if (this.isLive) {
      btn.addClass('active').attr('title', 'Pause Live Monitoring');
      btn.find('.live-status-text').text('Live Monitoring (3s)');
      this.startPolling();
    } else {
      btn.removeClass('active').attr('title', 'Resume Live Monitoring');
      btn.find('.live-status-text').text('Monitoring Paused');
      this.stopPolling();
    }
  }

  startPolling() {
    this.stopPolling();
    this.pollTimer = setInterval(() => {
      if (this.view.currentTab === 'monitoring') {
        if (this.handler.connectionLostError || !this.handler.connection || (this.handler.connection as any).reconnectDialogVisible) {
          this.stopPolling();
          return;
        }
        this.fetchOverview(true);
      }
    }, this.pollInterval);
  }

  stopPolling() {
    if (this.pollTimer) {
      clearInterval(this.pollTimer);
      this.pollTimer = null;
    }
  }

  toggleSection(sectionKey: string) {
    const isExpanded = !this.expandedSections[sectionKey];
    this.expandedSections[sectionKey] = isExpanded;
    try {
      localStorage.setItem('postbird:monitor:sections', JSON.stringify(this.expandedSections));
    } catch (e) {}

    const sectionEl = this.content.find(`.monitor-section[data-section="${sectionKey}"]`);
    if (isExpanded) {
      sectionEl.addClass('expanded');
      // Load data if empty
      if (sectionKey === 'queries' && !this.queriesData) this.fetchQueries();
      if (sectionKey === 'storage' && !this.storageData) this.fetchStorage();
      if (sectionKey === 'vacuum' && !this.vacuumData) this.fetchVacuum();
      if (sectionKey === 'replication' && !this.replicationData) this.fetchReplication();
      if (sectionKey === 'slow_queries' && !this.slowQueryData) this.fetchSlowQueries();
      if (sectionKey === 'indexes' && !this.indexesData) this.fetchIndexes();
    } else {
      sectionEl.removeClass('expanded');
    }
  }

  async refreshSection(sectionKey: string) {
    switch (sectionKey) {
      case 'overview':
        return this.fetchOverview();
      case 'queries':
        return this.fetchQueries();
      case 'storage':
        return this.fetchStorage();
      case 'vacuum':
        return this.fetchVacuum();
      case 'replication':
        return this.fetchReplication();
      case 'slow_queries':
        return this.fetchSlowQueries();
      case 'indexes':
        return this.fetchIndexes();
    }
  }

  async refreshAll() {
    App.startLoading('Refreshing monitoring metrics...');
    try {
      await Promise.all([
        this.fetchOverview(),
        this.fetchQueries(),
        this.fetchStorage(),
        this.fetchVacuum(),
        this.fetchReplication(),
        this.fetchSlowQueries(),
        this.fetchIndexes()
      ]);
    } finally {
      App.stopLoading();
    }
  }

  async fetchOverview(isSilent: boolean = false) {
    try {
      const data = await this.model.fetchRealtimeStats();
      this.overviewData = data;

      // Calculate QPS delta
      const now = Date.now();
      let qps = 0;
      if (this.prevXact !== null && this.prevSampleTime !== null) {
        const timeDiffSec = Math.max(0.5, (now - this.prevSampleTime) / 1000);
        const xactDiff = Math.max(0, data.database.totalXact - this.prevXact);
        qps = Math.round(xactDiff / timeDiffSec);
      }
      this.prevXact = data.database.totalXact;
      this.prevSampleTime = now;

      // Push to rolling history
      this.qpsHistory.push(qps);
      if (this.qpsHistory.length > 30) this.qpsHistory.shift();

      this.latencyHistory.push(data.summedQueryTimeMs);
      if (this.latencyHistory.length > 30) this.latencyHistory.shift();

      // Update Section Summary
      this.sectionSummaries.overview = `${data.connections.total}/${data.connections.max} conns • ${data.database.cacheHitRatio}% cache hit • ${qps} QPS • ${data.activeQueries.length} active queries`;
      this.updateSectionSummary('overview', this.sectionSummaries.overview);

      // Render updated Overview Content DOM
      this.updateOverviewDom(qps);
    } catch (error) {
      if (error && (error as any).message && (
        (error as any).message.includes("Connection terminated") ||
        (error as any).message.includes("server closed the connection") ||
        (error as any).message.includes("Client has encountered a connection error")
      )) {
        this.stopPolling();
      }
      if (!isSilent) {
        $u.alertError('Failed to fetch overview metrics', { detail: (error as any).toString() });
      }
    }
  }

  updateOverviewDom(currentQps: number) {
    const sec = this.content.find('.monitor-section[data-section="overview"]');
    if (!sec.length || !this.overviewData) return;

    const d = this.overviewData;

    // 1. KPI Cards
    sec.find('.metric-conns-val').text(`${d.connections.total} / ${d.connections.max}`);
    sec.find('.metric-conns-sub').text(`${d.connections.active} active, ${d.connections.idleInTransaction} idle in tx`);
    sec.find('.metric-conns-bar').css('width', `${d.connections.percent}%`);

    sec.find('.metric-cache-val').text(`${d.database.cacheHitRatio}%`);
    sec.find('.metric-cache-sub').text(d.database.cacheHitRatio >= 99 ? '🟢 Optimal buffer cache' : '🟡 High disk read ratio');

    sec.find('.metric-qps-val').text(`${currentQps} tx/s`);
    const commits = Number(d.database.xactCommit || 0).toLocaleString();
    const rollbacks = Number(d.database.xactRollback || 0).toLocaleString();
    sec.find('.metric-qps-sub').text(`${commits} commits, ${rollbacks} rollbacks`);

    sec.find('.metric-load-val').text(`${d.summedQueryTimeMs} ms`);
    sec.find('.metric-load-sub').text(`${d.activeQueries.length} running or waiting`);

    // 2. Charts
    const qpsSvg = (Sparkline as any).renderSvg(this.qpsHistory, { strokeColor: '#007aff', unit: ' tx/s' });
    sec.find('.chart-container-qps').html(qpsSvg);

    const latSvg = (Sparkline as any).renderSvg(this.latencyHistory, { strokeColor: '#ff9500', unit: ' ms' });
    sec.find('.chart-container-latency').html(latSvg);

    // 3. Top Toolbar: Server Uptime
    const uptimeChip = this.content.find('.uptime-chip');
    if (d.uptime && d.uptime.uptimeSeconds > 0) {
      uptimeChip.find('.uptime-value').text(d.uptime.formatted);
      const startedStr = d.uptime.startTime ? new Date(d.uptime.startTime).toLocaleString() : 'N/A';
      uptimeChip.attr('title', `PostgreSQL Server Uptime\nStarted: ${startedStr}`);
      uptimeChip.show();
    } else {
      uptimeChip.hide();
    }

    // 4. Compact Invalid Indexes Banner below charts
    const banner = sec.find('.invalid-indexes-banner');
    if (d.invalidIndexes && d.invalidIndexes.length > 0) {
      const count = d.invalidIndexes.length;
      let text = '';
      if (count === 1) {
        const idx = d.invalidIndexes[0];
        text = `<strong>1 invalid index detected:</strong> <code>${(global as any).ViewHelpers.escapeHTML(idx.index_name)}</code> on <code>${(global as any).ViewHelpers.escapeHTML(idx.table_name)}</code> (${idx.index_size_pretty}) &bull; Skipped by queries, consumes write I/O`;
      } else {
        const names = d.invalidIndexes.map((i: any) => `<code>${(global as any).ViewHelpers.escapeHTML(i.index_name)}</code>`).join(', ');
        text = `<strong>${count} invalid indexes detected:</strong> ${names} &bull; Skipped by queries, consume write I/O`;
      }
      banner.find('.banner-text').html(text);
      banner.show();
    } else {
      banner.hide();
    }
  }

  async fetchQueries(isSilent: boolean = false) {
    try {
      const queries = await this.model.fetchActiveQueries();
      this.queriesData = queries;

      // Update Section Summary
      if (!queries || queries.length === 0) {
        this.sectionSummaries.queries = 'No active client queries';
      } else {
        const longest = queries[0]?.duration_seconds || 0;
        this.sectionSummaries.queries = `${queries.length} active or waiting queries (longest: ${longest}s)`;
      }
      this.updateSectionSummary('queries', this.sectionSummaries.queries);

      this.updateQueriesDom(queries);
    } catch (e: any) {
      if (!isSilent) {
        $u.alertError('Failed to fetch active queries', { detail: e.toString() });
      }
    }
  }

  updateQueriesDom(queries: any[]) {
    const sec = this.content.find('.monitor-section[data-section="queries"]');
    if (!sec.length) return;

    // Check lock contention & blocked queries
    const blockedQueries = (queries || []).filter((q: any) => q.is_blocked);
    const banner = sec.find('.lock-conflicts-banner');
    if (blockedQueries.length > 0) {
      const blockerPids = Array.from(new Set(blockedQueries.flatMap((q: any) => q.blocking_pids)));
      banner.html(`
        <strong>⚠️ Lock Contention Detected:</strong>
        <span>${blockedQueries.length} query(ies) are currently waiting on locks held by PID: <strong>${blockerPids.join(', ')}</strong></span>
      `).show();
    } else {
      banner.hide();
    }

    const tbody = sec.find('.active-queries-table tbody');
    tbody.empty();

    if (!queries || queries.length === 0) {
      tbody.html('<tr><td colspan="9" class="text-muted text-center" style="padding: 16px;">No active client queries executing currently.</td></tr>');
      return;
    }

    queries.forEach((q: any) => {
      const isLong = parseFloat(q.duration_seconds) > 5;
      const durationClass = isLong ? 'badge-danger' : 'badge-normal';
      const waitBadge = q.wait_event ? `<span class="wait-badge" title="${q.wait_event_type}">${q.wait_event}</span>` : '<span class="text-muted">-</span>';
      const clientName = q.application_name || q.client_hostname || '-';
      const clientAddr = q.client_addr ? (q.client_addr + (q.client_port ? ':' + q.client_port : '')) : 'local (unix)';
      const queryText = q.query || '';

      let stateBadge = `<span class="state-pill state-${q.state}">${q.state}</span>`;
      if (q.is_blocked) {
        stateBadge += ` <span class="lock-badge badge-blocked" title="Blocked by PID ${q.blocking_pids.join(', ')}">⛔ Blocked (${q.blocking_pids.join(', ')})</span>`;
      }
      if (q.blocking_count > 0) {
        stateBadge += ` <span class="lock-badge badge-blocker" title="Holding locks blocking ${q.blocking_count} query(ies)">⚠️ Blocker (${q.blocking_count})</span>`;
      }

      const rowClass = q.blocking_count > 0 ? 'row-blocker' : (q.is_blocked ? 'row-blocked' : '');

      const killBtn = q.blocking_count > 0 
        ? `<button class="btn-native-small btn-terminate-query" data-pid="${q.pid}" title="Kill Blocker Backend (pg_terminate_backend)" style="color: #d70015; font-weight: 600;">Kill Blocker</button>`
        : `<button class="btn-native-small btn-terminate-query" data-pid="${q.pid}" title="Terminate Connection (pg_terminate_backend)">Kill</button>`;

      const row = `
        <tr data-pid="${q.pid}" class="${rowClass}">
          <td><strong>${q.pid}</strong></td>
          <td>${q.usename || '-'}</td>
          <td title="${clientName}"><strong>${clientName}</strong></td>
          <td class="text-muted" title="${clientAddr}"><small>${clientAddr}</small></td>
          <td>${stateBadge}</td>
          <td>${waitBadge}</td>
          <td><span class="duration-badge ${durationClass}">${q.duration_seconds}s</span></td>
          <td class="query-cell" data-pid="${q.pid}" title="Click to view full SQL&#10;${(global as any).ViewHelpers.escapeHTML(queryText)}"><code>${(global as any).ViewHelpers.escapeHTML(queryText.substring(0, 100))}</code></td>
          <td class="actions-cell">
            <button class="btn-native-small btn-view-query" data-pid="${q.pid}" title="View Full SQL">View SQL</button>
            <button class="btn-native-small btn-cancel-query" data-pid="${q.pid}" title="Cancel Query (pg_cancel_backend)">Cancel</button>
            ${killBtn}
          </td>
        </tr>
      `;
      tbody.append(row);
    });
  }

  async fetchStorage() {
    try {
      const data = await this.model.fetchStorageStats();
      this.storageData = data;

      // Update Section Summary
      const activeIdxText = data.activeIndexesPretty || data.totalIndexesPretty;
      this.sectionSummaries.storage = `DB: ${data.dbSizePretty} • Active Indexes: ${activeIdxText} (${data.bufferFitPercent}% of shared_buffers)`;
      this.updateSectionSummary('storage', this.sectionSummaries.storage);

      const sec = this.content.find('.monitor-section[data-section="storage"]');
      if (!sec.length) return;

      // Update Gauge Bar & Badges (based on active indexes, non-alarmist coloring)
      const pct = Math.round(data.bufferFitPercent || 0);
      const fillPct = Math.min(100, Math.max(0, pct));
      const fill = sec.find('.storage-gauge-fill');
      const badge = sec.find('.storage-fit-badge');

      fill.css('width', `${fillPct}%`);

      // Update separated text legend above gauge bar
      sec.find('.storage-gauge-active-val').text(activeIdxText || '0 Bytes');
      if (data.unusedIndexesBytes > 0) {
        sec.find('.storage-gauge-unused-note').text(`(excl. ${data.unusedIndexesPretty} unused, ${data.totalIndexesPretty} total)`).show();
      } else {
        sec.find('.storage-gauge-unused-note').text(`(${data.totalIndexesPretty} total)`).show();
      }
      sec.find('.storage-gauge-buffers-val').text(data.sharedBuffersPretty || '-');
      sec.find('.storage-gauge-pct').text(`(${pct}%)`);

      fill.removeClass('fill-normal fill-optimal fill-warning fill-extended fill-danger');
      badge.removeClass('badge-fit-normal badge-fit-optimal badge-fit-warning badge-fit-extended badge-fit-danger');

      if (pct > 100) {
        fill.addClass('fill-extended');
        badge.addClass('badge-fit-extended').text(`${pct}% • Buffered via OS Page Cache`);
      } else if (pct >= 75) {
        fill.addClass('fill-optimal');
        badge.addClass('badge-fit-optimal').text(`${pct}% • Balanced Buffer Usage`);
      } else {
        fill.addClass('fill-normal');
        badge.addClass('badge-fit-normal').text(`${pct}% • Fits in shared_buffers`);
      }

      // Update Metric Chips
      sec.find('.storage-db-size-val').text(data.dbSizePretty || '-');
      sec.find('.storage-active-index-size-val').text(activeIdxText || '-');
      sec.find('.storage-index-size-val').text(data.totalIndexesPretty || '-');
      if (data.unusedIndexesBytes > 0) {
        sec.find('.chip-unused-indexes').show();
        sec.find('.storage-unused-index-size-val').text(data.unusedIndexesPretty);
      } else {
        sec.find('.chip-unused-indexes').hide();
      }
      sec.find('.storage-buffers-val').text(data.sharedBuffersPretty || '-');
      sec.find('.storage-cache-val').text(data.effectiveCachePretty || '-');
      sec.find('.storage-workmem-val').text(data.workMemPretty || '-');

      // Update Tables List with dedicated Indexes (Count & Unused) and Index Scans columns
      const tbody = sec.find('.top-tables-table tbody');
      tbody.empty();
      if (!data.topTables || data.topTables.length === 0) {
        tbody.append(`
          <tr>
            <td colspan="7" class="text-muted text-center" style="padding: 14px;">No user tables found in current database.</td>
          </tr>
        `);
      } else {
        data.topTables.forEach((t: any) => {
          const totalIdx = Number(t.total_indexes_count || 0);
          const unusedIdx = Number(t.unused_indexes_count || 0);
          const totalScans = Number(t.idx_scans || 0) + Number(t.seq_scans || 0);

          // Indexes column: total count + note about unused
          let indexesHtml = '';
          if (totalIdx === 0) {
            indexesHtml = '<span class="text-muted">0</span>';
          } else if (unusedIdx > 0) {
            const safeNames = (global as any).ViewHelpers.escapeHTML(t.unused_index_names || '');
            const tooltip = `Unused (${t.unused_indexes_pretty}): ${safeNames}`;
            indexesHtml = `<strong>${totalIdx}</strong> <span class="table-unused-badge" title="${tooltip}">⚠️ ${unusedIdx} unused (${t.unused_indexes_pretty})</span>`;
          } else {
            indexesHtml = `<strong>${totalIdx}</strong> <span class="table-used-badge text-muted">(all active)</span>`;
          }

          // Index Scans column: scan activity
          let scansHtml = '';
          if (totalIdx === 0) {
            scansHtml = '<span class="table-used-badge text-muted">Seq scan only</span>';
          } else if (totalScans > 0) {
            const idxScansStr = Number(t.idx_scans || 0).toLocaleString();
            const seqScansStr = Number(t.seq_scans || 0).toLocaleString();
            const pct = Math.round(Number(t.index_usage_pct || 0));
            scansHtml = `<span class="scan-pct-pill" title="${idxScansStr} index scans, ${seqScansStr} seq scans">${pct}% idx</span> <span class="table-used-badge">${idxScansStr} scans</span>`;
          } else {
            scansHtml = '<span class="table-used-badge text-muted">0 scans</span>';
          }

          tbody.append(`
            <tr>
              <td><strong>${(global as any).ViewHelpers.escapeHTML(t.table_name)}</strong></td>
              <td>${Number(t.live_rows).toLocaleString()}</td>
              <td>${t.table_size_pretty}</td>
              <td>${indexesHtml}</td>
              <td>${t.index_size_pretty}</td>
              <td>${scansHtml}</td>
              <td><strong>${t.total_size_pretty}</strong></td>
            </tr>
          `);
        });
      }
    } catch (e: any) {
      $u.alertError('Failed to fetch storage stats', { detail: e.toString() });
    }
  }

  async fetchVacuum() {
    try {
      const data = await this.model.fetchVacuumStats();
      this.vacuumData = data;

      const repackInProgress = data.repackInProgress || [];
      const activeSummary = repackInProgress.length > 0
        ? `${data.inProgress.length} active vacuums • ${repackInProgress.length} active repacks`
        : `${data.inProgress.length} active vacuums`;
      this.sectionSummaries.vacuum = `${data.highBloatCount} tables with >20% dead rows • ${activeSummary}`;
      this.updateSectionSummary('vacuum', this.sectionSummaries.vacuum);

      const sec = this.content.find('.monitor-section[data-section="vacuum"]');
      if (!sec.length) return;

      const escapeHTML = (global as any).ViewHelpers.escapeHTML;

      // In progress vacuums & repacks (PG 19+ pg_stat_progress_repack)
      const progBlock = sec.find('.vacuum-progress-block');
      if (data.inProgress.length > 0 || repackInProgress.length > 0) {
        progBlock.show().empty();
        data.inProgress.forEach((p: any) => {
          progBlock.append(`
            <div class="active-vacuum-pill">
              <strong>Active Vacuum:</strong> Table <code>${escapeHTML(p.table_name)}</code> (PID ${p.pid}) — Phase: <em>${escapeHTML(p.phase)}</em> (${p.percent_complete ?? 0}% scanned)
            </div>
          `);
        });
        repackInProgress.forEach((p: any) => {
          const cmd = escapeHTML(p.command || 'REPACK');
          progBlock.append(`
            <div class="active-vacuum-pill">
              <strong>Active ${cmd}:</strong> Table <code>${escapeHTML(p.table_name)}</code> (PID ${p.pid}) — Phase: <em>${escapeHTML(p.phase)}</em> (${p.percent_complete ?? 0}% scanned)
            </div>
          `);
        });
      } else {
        progBlock.hide();
      }

      // Bloat Table
      const tbody = sec.find('.table-bloat-table tbody');
      tbody.empty();
      if (data.tables.length === 0) {
        tbody.html('<tr><td colspan="8" class="text-muted text-center" style="padding: 16px;">All user tables have healthy tuple statistics.</td></tr>');
      } else {
        const supportsRepack = Boolean(this.handler.connection?.supportRepack?.());
        const isReadOnly = Boolean(this.handler.connection?.options?.read_only);
        const quoteIdent = (id: string) => `"${String(id).replace(/"/g, '""')}"`;

        data.tables.forEach((t: any) => {
          const isHigh = parseFloat(t.dead_pct) >= 20;
          const pctClass = isHigh ? 'badge-danger' : 'badge-normal';
          const lastAuto = t.last_autovacuum ? (global as any).ViewHelpers.timeFormat(new Date(t.last_autovacuum)) : 'Never';
          const schema = t.schemaname || String(t.table_name || '').split('.')[0] || 'public';
          const relname = t.relname || String(t.table_name || '').split('.').slice(1).join('.');
          const qualifiedTable = `${quoteIdent(schema)}.${quoteIdent(relname)}`;

          let actionButtonsHtml = '';
          if (supportsRepack) {
            const repackSql = `REPACK (CONCURRENTLY) ${qualifiedTable};`;
            actionButtonsHtml = `<button class="btn-native-small btn-copy-repack-table" data-sql="${escapeHTML(repackSql)}" title="Copy REPACK (CONCURRENTLY) SQL">Copy REPACK SQL</button>`;
            if (!isReadOnly) {
              actionButtonsHtml += ` <button class="btn-native-small btn-run-repack-table" data-schema="${escapeHTML(schema)}" data-table="${escapeHTML(relname)}" title="Run REPACK (CONCURRENTLY) online">Repack</button>`;
            }
          } else {
            const vacuumSql = `VACUUM (VERBOSE, ANALYZE) ${qualifiedTable};`;
            actionButtonsHtml = `<button class="btn-native-small btn-copy-repack-table" data-sql="${escapeHTML(vacuumSql)}" title="Copy VACUUM SQL">Copy VACUUM SQL</button>`;
          }

          tbody.append(`
            <tr>
              <td><strong>${escapeHTML(t.table_name)}</strong></td>
              <td>${Number(t.live_rows).toLocaleString()}</td>
              <td>${Number(t.dead_rows).toLocaleString()}</td>
              <td><span class="duration-badge ${pctClass}">${t.dead_pct}%</span></td>
              <td>${lastAuto}</td>
              <td>${t.autovacuum_count || 0}</td>
              <td>${isHigh ? '⚠️ Needs VACUUM' : '🟢 Healthy'}</td>
              <td>${actionButtonsHtml}</td>
            </tr>
          `);
        });
      }
    } catch (e: any) {
      $u.alertError('Failed to fetch vacuum stats', { detail: e.toString() });
    }
  }

  async fetchReplication(isSilent: boolean = false) {
    try {
      const data = await this.model.fetchReplicationStats();
      this.replicationData = data;

      const sec = this.content.find('.monitor-section[data-section="replication"]');
      if (!sec.length) return;

      if (!data.isConfigured) {
        sec.hide();
        return;
      }

      sec.show();

      const role = data.isReplica ? 'Standby Node' : 'Primary Node';
      const standbySummary = data.standbys.length > 0 ? `${data.standbys.length} standbys connected` : 'Single node';
      const slotSummary = `${data.inactiveSlotsCount} inactive slots`;
      this.sectionSummaries.replication = `${role} • ${standbySummary} • ${slotSummary}`;
      this.updateSectionSummary('replication', this.sectionSummaries.replication);

      // Standby / Receiver Table
      const tbody = sec.find('.replication-nodes-table tbody');
      tbody.empty();

      if (data.isReplica) {
        if (data.walReceiver) {
          tbody.append(`
            <tr>
              <td><strong>Upstream: ${data.walReceiver.sender_host}:${data.walReceiver.sender_port}</strong></td>
              <td>Standby (Receiver)</td>
              <td><span class="state-pill state-active">${data.walReceiver.status}</span></td>
              <td>${data.walReceiver.lag_seconds}s lag</td>
              <td>Last replayed: ${data.walReceiver.last_replayed_at || '-'}</td>
            </tr>
          `);
        } else {
          tbody.html('<tr><td colspan="5" class="text-muted text-center">Connected as Standby, but wal_receiver is inactive.</td></tr>');
        }
      } else {
        if (data.standbys.length === 0) {
          tbody.html('<tr><td colspan="5" class="text-muted text-center" style="padding: 14px;">No streaming replication standbys connected.</td></tr>');
        } else {
          data.standbys.forEach((s: any) => {
            tbody.append(`
              <tr>
                <td><strong>${s.application_name}</strong> (${s.client_addr || 'local'})</td>
                <td>${s.sync_state}</td>
                <td><span class="state-pill state-active">${s.state}</span></td>
                <td><strong>${s.byte_lag}</strong></td>
                <td>Write: ${s.write_lag} / Replay: ${s.replay_lag}</td>
              </tr>
            `);
          });
        }
      }

      // Slots
      const slotsList = sec.find('.replication-slots-list');
      slotsList.empty();
      if (data.replicationSlots.length === 0) {
        slotsList.html('<span class="text-muted">No replication slots configured.</span>');
      } else {
        data.replicationSlots.forEach((slot: any) => {
          const slotClass = slot.active ? 'slot-active' : 'slot-inactive-warning';
          slotsList.append(`
            <div class="replication-slot-item ${slotClass}">
              <strong>${slot.slot_name}</strong> (${slot.plugin || 'physical'}): 
              ${slot.active ? '🟢 Active' : '🔴 Inactive (Warning)'} — Retaining <strong>${slot.retained_wal}</strong> WAL
            </div>
          `);
        });
      }
    } catch (e: any) {
      const sec = this.content.find('.monitor-section[data-section="replication"]');
      if (sec.length) sec.hide();
      if (!isSilent) {
        $u.alertError('Failed to fetch replication stats', { detail: e.toString() });
      }
    }
  }

  async fetchSlowQueries() {
    try {
      const data = await this.model.fetchSlowQueries();
      this.slowQueryData = data;

      const sec = this.content.find('.monitor-section[data-section="slow_queries"]');
      if (!sec.length) return;

      if (!data.hasExtension) {
        this.sectionSummaries.slow_queries = 'pg_stat_statements: extension not enabled';
        this.updateSectionSummary('slow_queries', this.sectionSummaries.slow_queries);

        sec.find('.slow-queries-not-installed').show();
        sec.find('.slow-queries-installed').hide();
      } else {
        this.sectionSummaries.slow_queries = `pg_stat_statements: active (${data.queries.length} queries listed)`;
        this.updateSectionSummary('slow_queries', this.sectionSummaries.slow_queries);

        sec.find('.slow-queries-not-installed').hide();
        sec.find('.slow-queries-installed').show();

        const tbody = sec.find('.slow-queries-table tbody');
        tbody.empty();
        if (data.queries.length === 0) {
          tbody.html('<tr><td colspan="7" class="text-muted text-center" style="padding: 16px;">No query statistics recorded yet in pg_stat_statements.</td></tr>');
        } else {
          data.queries.forEach((q: any, idx: number) => {
            const rawAvg = `${Number(q.avg_time_ms).toLocaleString()} ms`;
            const rawMax = q.max_time_ms ? `${Number(q.max_time_ms).toLocaleString()} ms` : '-';
            const prettyAvg = q.avg_time_pretty || (global as any).ViewHelpers.formatDurationMs(q.avg_time_ms);
            const prettyMax = q.max_time_pretty || (global as any).ViewHelpers.formatDurationMs(q.max_time_ms);
            const targetTable = q.target_table || (global as any).ViewHelpers.extractTargetTable(q.query || '');
            const queryText = q.query || '';
            const escapedQuery = (global as any).ViewHelpers.escapeHTML(queryText);
            const previewText = (global as any).ViewHelpers.escapeHTML(queryText.substring(0, 140));

            tbody.append(`
              <tr data-index="${idx}">
                <td title="Exact: ${rawAvg}"><strong>${prettyAvg}</strong></td>
                <td title="Exact: ${rawMax}">${prettyMax}</td>
                <td>${Number(q.calls).toLocaleString()}</td>
                <td>${Number(q.rows).toLocaleString()}</td>
                <td><strong class="table-name-badge">${(global as any).ViewHelpers.escapeHTML(targetTable)}</strong></td>
                <td class="query-cell clickable-query-cell" data-index="${idx}" title="Click to view full SQL&#10;${escapedQuery}"><code>${previewText}</code></td>
                <td class="actions-cell">
                  <button class="btn-native-small btn-view-slow-query" data-index="${idx}" title="View Full SQL">View SQL</button>
                </td>
              </tr>
            `);
          });
        }
      }
    } catch (e: any) {
      $u.alertError('Failed to fetch slow queries', { detail: e.toString() });
    }
  }

  async fetchIndexes(isSilent: boolean = false) {
    try {
      const data = await this.model.fetchIndexHealth();
      this.indexesData = data;

      const invalidCount = (data.invalid || []).length;
      const unusedCount = data.unused.length;
      const dupCount = data.duplicates.length;
      const summaryParts: string[] = [];
      if (invalidCount > 0) {
        summaryParts.push(`⚠️ ${invalidCount} invalid`);
      }
      summaryParts.push(`${unusedCount} unused (${data.totalUnusedSizePretty})`);
      summaryParts.push(`${dupCount} duplicate`);
      this.sectionSummaries.indexes = summaryParts.join(' • ');
      this.updateSectionSummary('indexes', this.sectionSummaries.indexes);

      const sec = this.content.find('.monitor-section[data-section="indexes"]');
      if (!sec.length) return;

      // 0. Invalid indexes table
      const invalidWrapper = sec.find('.invalid-indexes-wrapper');
      const invalidTbody = sec.find('.invalid-indexes-table tbody');
      invalidTbody.empty();
      if (invalidCount > 0) {
        invalidWrapper.show();
        data.invalid.forEach((idx: any) => {
          const reindexSql = `REINDEX INDEX CONCURRENTLY "${idx.schemaname}"."${idx.index_name}";`;
          const dropSql = `DROP INDEX CONCURRENTLY IF EXISTS "${idx.schemaname}"."${idx.index_name}";`;
          invalidTbody.append(`
            <tr>
              <td><strong>${(global as any).ViewHelpers.escapeHTML(idx.table_name)}</strong></td>
              <td><code>${(global as any).ViewHelpers.escapeHTML(idx.index_name)}</code></td>
              <td><strong>${idx.index_size_pretty}</strong></td>
              <td><span class="tag error" title="Index build failed or was interrupted (indisvalid=false). Unused by queries, but updated on writes.">invalid</span></td>
              <td class="actions-cell">
                <button class="btn-native-small btn-copy-reindex-index" data-sql="${(global as any).ViewHelpers.escapeHTML(reindexSql)}" title="Copy REINDEX SQL">Copy REINDEX SQL</button>
                <button class="btn-native-small btn-copy-drop-index" data-sql="${(global as any).ViewHelpers.escapeHTML(dropSql)}" title="Copy DROP INDEX SQL">Copy DROP SQL</button>
                <button class="btn-native-small btn-open-index-table" data-schema="${(global as any).ViewHelpers.escapeHTML(idx.schemaname)}" data-table="${(global as any).ViewHelpers.escapeHTML(idx.table_name)}" title="Open Table Structure">Structure &rarr;</button>
              </td>
            </tr>
          `);
        });
      } else {
        invalidWrapper.hide();
      }

      // 1. Unused indexes table
      const unusedTbody = sec.find('.unused-indexes-table tbody');
      unusedTbody.empty();
      if (data.unused.length === 0) {
        unusedTbody.html('<tr><td colspan="5" class="text-muted text-center" style="padding: 14px;">🟢 No unused indexes detected. All user indexes are actively scanned!</td></tr>');
      } else {
        data.unused.forEach((idx: any) => {
          const dropSql = `DROP INDEX CONCURRENTLY IF EXISTS "${idx.schemaname}"."${idx.index_name}";`;
          unusedTbody.append(`
            <tr>
              <td><strong>${(global as any).ViewHelpers.escapeHTML(idx.table_name)}</strong></td>
              <td><code>${(global as any).ViewHelpers.escapeHTML(idx.index_name)}</code></td>
              <td><strong>${idx.index_size_pretty}</strong></td>
              <td><span class="state-pill state-idle">0 scans</span></td>
              <td class="actions-cell">
                <button class="btn-native-small btn-copy-drop-index" data-sql="${(global as any).ViewHelpers.escapeHTML(dropSql)}" title="Copy DROP INDEX SQL">Copy DROP SQL</button>
              </td>
            </tr>
          `);
        });
      }

      // 2. Duplicate indexes table
      const dupTbody = sec.find('.duplicate-indexes-table tbody');
      dupTbody.empty();
      if (data.duplicates.length === 0) {
        dupTbody.html('<tr><td colspan="5" class="text-muted text-center" style="padding: 14px;">🟢 No duplicate or redundant indexes detected.</td></tr>');
      } else {
        data.duplicates.forEach((idx: any) => {
          const dropSql = `DROP INDEX CONCURRENTLY IF EXISTS ${idx.index_name};`;
          dupTbody.append(`
            <tr>
              <td><strong>${(global as any).ViewHelpers.escapeHTML(idx.table_name)}</strong></td>
              <td><code>${(global as any).ViewHelpers.escapeHTML(idx.index_name)}</code></td>
              <td><span class="text-muted">Redundant of</span> <code>${(global as any).ViewHelpers.escapeHTML(idx.duplicate_of)}</code></td>
              <td><strong>${idx.index_size_pretty}</strong></td>
              <td class="actions-cell">
                <button class="btn-native-small btn-copy-drop-index" data-sql="${(global as any).ViewHelpers.escapeHTML(dropSql)}" title="Copy DROP INDEX SQL">Copy DROP SQL</button>
              </td>
            </tr>
          `);
        });
      }
    } catch (e: any) {
      if (!isSilent) {
        $u.alertError('Failed to analyze indexes', { detail: e.toString() });
      }
    }
  }

  updateSectionSummary(sectionKey: string, summary: string) {
    this.content.find(`.monitor-section[data-section="${sectionKey}"] .section-summary-text`).text(summary);
  }

  async cancelQuery(pid: number) {
    if (!(await $u.confirm(`Are you sure you want to cancel the query for backend PID ${pid}? (pg_cancel_backend)`, { button: "Cancel Query" }))) return;
    try {
      App.startLoading(`Canceling query PID ${pid}...`);
      const success = await this.model.cancelQuery(pid);
      if (success) {
        $u.alert(`Query PID ${pid} has been canceled.`, { info: 'info' });
        await this.fetchOverview();
        await this.fetchQueries();
      } else {
        $u.alert(`Could not cancel query PID ${pid} (query may have already finished).`, { info: 'warn' });
      }
    } catch (err: any) {
      $u.alertError(`Failed to cancel query PID ${pid}`, { detail: err.toString() });
    } finally {
      App.stopLoading();
    }
  }

  async terminateQuery(pid: number) {
    if (!(await $u.confirm(`Force terminate session PID ${pid}? This will close the client connection completely.`, { button: "Terminate" }))) return;
    try {
      App.startLoading(`Terminating connection PID ${pid}...`);
      const success = await this.model.terminateQuery(pid);
      if (success) {
        $u.alert(`Connection PID ${pid} terminated.`, { info: 'info' });
        await this.fetchOverview();
        await this.fetchQueries();
      } else {
        $u.alert(`Could not terminate session PID ${pid}.`, { info: 'warn' });
      }
    } catch (err: any) {
      $u.alertError(`Failed to terminate connection PID ${pid}`, { detail: err.toString() });
    } finally {
      App.stopLoading();
    }
  }
}

declare var Monitoring__: typeof Monitoring;

module.exports = Monitoring;
(global as any).Monitoring = Monitoring;
