(() => {
  'use strict';
  const targets = document.querySelectorAll('[data-nexus-updates]');
  if (!targets.length || !window.NexusReleaseFeed) return;
  const feed = window.NexusReleaseFeed;
  let entries = feed.snapshot;
  let lastRequest = 0;
  let activeRequest = null;

  function lines(body) {
    return String(body || '').replace(/\\r\\n|\\n/g, '\n').split(/\r?\n/);
  }

  function appendBody(parent, body, summary) {
    const list = document.createElement('ul');
    let previousItem = null;
    let count = 0;
    for (const line of lines(body)) {
      if (!line.trim()) continue;
      const bullet = line.match(/^(\s*)[-*]\s+(.*)$/);
      if (summary && bullet && bullet[1].length) continue;
      if (summary && count >= 4) break;
      const item = document.createElement('li');
      item.textContent = bullet ? bullet[2] : line.trim();
      if (bullet?.[1].length && previousItem) {
        let nested = previousItem.querySelector('ul');
        if (!nested) {
          nested = document.createElement('ul');
          previousItem.append(nested);
        }
        nested.append(item);
      } else {
        list.append(item);
        previousItem = item;
        count += 1;
      }
    }
    parent.append(list);
  }

  function dateLabel(value) {
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? '' : date.toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }

  function render(saved = false) {
    targets.forEach(target => {
      const latestOnly = target.dataset.nexusUpdates === 'latest';
      target.replaceChildren();
      const selected = latestOnly ? entries.slice(0, 1) : entries;
      if (!selected.length) {
        const empty = document.createElement('p');
        empty.className = 'muted';
        empty.textContent = 'No published updates yet.';
        target.append(empty);
      }
      selected.forEach((entry, index) => {
        const article = document.createElement(latestOnly ? 'article' : 'details');
        article.className = latestOnly ? 'nexus-release nexus-latest' :
          'nexus-release nexus-changelog-entry';
        if (!latestOnly) article.open = index === 0;
        const title = document.createElement(latestOnly ? 'h3' : 'summary');
        title.textContent = entry.title;
        article.append(title);
        const meta = document.createElement('div');
        meta.className = 'nexus-release-meta';
        const version = document.createElement('span');
        version.className = 'chip';
        version.textContent = entry.client_version;
        const date = document.createElement('time');
        date.dateTime = entry.published_at;
        date.textContent = dateLabel(entry.published_at);
        meta.append(version, date);
        article.append(meta);
        appendBody(article, entry.body, latestOnly);
        if (latestOnly) {
          const link = document.createElement('a');
          link.href = 'changelog.html';
          link.className = 'inline-link';
          link.textContent = 'Read the complete release notes →';
          article.append(link);
        }
        target.append(article);
      });
      if (saved) {
        const status = document.createElement('p');
        status.className = 'nexus-release-status';
        status.textContent = 'Showing saved release notes. Live updates are temporarily unavailable.';
        target.append(status);
      }
    });
  }

  async function refresh() {
    if (activeRequest || Date.now() - lastRequest < 60000) return activeRequest;
    lastRequest = Date.now();
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    activeRequest = (async () => {
      try {
        const endpoint = new URL('/rest/v1/blossom_nexus_changelog', feed.url);
        endpoint.search = new URLSearchParams({
          select: 'client_version,title,body,sort_order,published_at',
          published: 'eq.true',
          order: 'published_at.desc,sort_order.desc',
          limit: '1000'
        });
        const response = await fetch(endpoint, {
          headers: {
            apikey: feed.publishableKey
          },
          credentials: 'omit',
          signal: controller.signal
        });
        if (!response.ok) throw new Error(`Changelog response ${response.status}`);
        const result = await response.json();
        if (!Array.isArray(result) || result.some(row => typeof row.title !== 'string' || typeof row
            .body !== 'string' || typeof row.client_version !== 'string')) {
          throw new Error('Invalid changelog response');
        }
        entries = result;
        render();
      } catch {
        render(true);
      } finally {
        clearTimeout(timeout);
        activeRequest = null;
      }
    })();
    return activeRequest;
  }

  render();
  refresh();
  window.addEventListener('focus', refresh);
})();
