(() => {
  'use strict';
  const data = window.NexusSettingsData;
  if (!data) return;
  const base = new URL('../settings/', document.currentScript.src);
  const caps = 'ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡxʏᴢ';
  const smallCaps = value => Array.from(value.toLowerCase(), char => {
    const index = 'abcdefghijklmnopqrstuvwxyz'.indexOf(char);
    return index < 0 ? char : caps[index];
  }).join('');
  const escape = value => String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[char]);
  const pageOrder = ['ALL_SETTINGS', 'JOBS', 'ORE_TRACKER', 'COOLDOWNS', 'COORDINATES', 'NETWORK', 'VOTES',
    'PINATA_TOOLS', 'NEARBY_ITEMS', 'MESSAGES', 'CRATE_WATCH', 'CHAT_CONTROLS', 'ADVERTISEMENTS',
    'RENTALS', 'MISCELLANEOUS', 'DOUBLE_HOTBAR', 'AUTO_SWAPPER', 'AUTO_DROPPER', 'SLOT_FILLER',
    'INVENTORY_MANAGEMENT', 'BLOCK_HIGHLIGHTS', 'CUSTOM_TAGS', 'CROSSHAIR', 'KEYBINDS', 'APPEARANCE',
    'DATA'
  ];
  const labels = {
    ALL_SETTINGS: 'All Settings',
    ORE_TRACKER: 'Ore Tracker',
    PINATA_TOOLS: 'Pinata Tools',
    NEARBY_ITEMS: 'Nearby Items',
    CRATE_WATCH: 'Crate Watch',
    CHAT_CONTROLS: 'Chat Controls',
    DOUBLE_HOTBAR: 'Double Hotbar',
    AUTO_SWAPPER: 'Auto Swapper',
    AUTO_DROPPER: 'Auto Dropper',
    SLOT_FILLER: 'Slot Filler',
    INVENTORY_MANAGEMENT: 'Inventory management',
    BLOCK_HIGHLIGHTS: 'Block Highlights',
    CUSTOM_TAGS: 'Custom Tags'
  };
  const pageLabel = page => labels[page] || page[0] + page.slice(1).toLowerCase();
  const choices = {
    'Cooldown HUD mode': ['Radial', 'Legacy'],
    'Radial layout': ['Horizontal', 'Vertical'],
    'Radial text position': ['Below', 'Left', 'Right'],
    'Maximum visible rows': ['4', '8', '12', '16'],
    'Display location': ['HUD', 'Standalone', 'Off'],
    'Interface theme': ['Modern', 'Compact']
  };

  document.querySelectorAll('[data-nexus-settings]').forEach((host, instance) => {
    let page = 'ALL_SETTINGS';
    let activeCard = null;
    let query = '';
    const state = {
      ...data.defaults
    };
    const localValues = new Map();
    let returnFocus = null;
    host.classList.add('nexus-settings-preview');
    host.innerHTML =
      `
      <div class="nexus-settings-toolbar"><span>Explore the Modern interface</span><button class="nexus-expand" type="button">Expand settings ↗</button></div>
      <div class="nexus-settings-viewport">
        <section class="nexus-settings-screen" aria-label="Interactive Blossom Nexus settings preview">
          <div class="nexus-settings-title">Blossom Nexus Settings</div>
          <input class="nexus-settings-search" type="search" placeholder="Search settings…" aria-label="Search Blossom Nexus settings">
          <div class="nexus-settings-tabs" role="tablist" aria-label="Nexus settings categories"></div>
          <button class="nexus-tab-arrow nexus-tab-prev" type="button" aria-label="Scroll settings categories left">‹</button>
          <button class="nexus-tab-arrow nexus-tab-next" type="button" aria-label="Scroll settings categories right">›</button>
          <div class="nexus-settings-content" id="nexus-settings-panel-${instance}" role="tabpanel" tabindex="0"></div>
          <button type="button" class="nexus-modern-button nexus-settings-done">Done</button>
          <div class="nexus-settings-closed" hidden><div>Blossom Nexus Settings</div><button class="nexus-modern-button" type="button" data-reopen>Open settings</button></div>
        </section>
      </div>
      <p class="nexus-settings-caption">Interactive website preview · Changes stay in this preview. Game actions require Minecraft.</p>`;
    const viewport = host.querySelector('.nexus-settings-viewport');
    const screen = host.querySelector('.nexus-settings-screen');
    const tabs = host.querySelector('.nexus-settings-tabs');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const scrollTabs = distance => tabs.scrollBy({
      left: distance,
      behavior: reducedMotion.matches ? 'auto' : 'smooth'
    });
    host.querySelector('.nexus-tab-prev').addEventListener('click', () => scrollTabs(-180));
    host.querySelector('.nexus-tab-next').addEventListener('click', () => scrollTabs(180));
    tabs.addEventListener('wheel', event => {
      if (event.ctrlKey) return;
      const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
      const multiplier = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? tabs.clientWidth : 1;
      const distance = delta * multiplier;
      const limit = tabs.scrollWidth - tabs.clientWidth;
      if ((distance > 0 && tabs.scrollLeft < limit - 1) || (distance < 0 && tabs.scrollLeft > 0)) {
        event.preventDefault();
        tabs.scrollLeft += distance;
      }
    }, {
      passive: false
    });
    const content = host.querySelector('.nexus-settings-content');
    const search = host.querySelector('.nexus-settings-search');
    const closed = host.querySelector('.nexus-settings-closed');
    const expand = host.querySelector('.nexus-expand');
    const dialog = document.createElement('dialog');
    dialog.className = 'nexus-settings-preview nexus-settings-dialog';
    dialog.setAttribute('aria-label', 'Expanded Nexus settings preview');
    dialog.innerHTML =
      '<div class="nexus-settings-toolbar"><span>Blossom Nexus · Modern settings preview</span><button type="button" class="nexus-close">Close ✕</button></div>';
    host.append(dialog);

    const valueFor = row => row.key ? state[row.key] : localValues.get(row.label) ?? row.value;

    function saveValue(row, value) {
      if (row.key) state[row.key] = value;
      else localValues.set(row.label, value);
    }

    function resize() {
      const width = viewport.getBoundingClientRect().width;
      const scale = width / 640;
      screen.style.setProperty('--nexus-screen-scale', scale);
      viewport.style.height = `${420 * scale}px`;
    }
    new ResizeObserver(resize).observe(viewport);

    function drawTabs() {
      const previousScroll = tabs.scrollLeft;
      tabs.innerHTML = pageOrder.map(key =>
        `<button type="button" id="nexus-tab-${instance}-${key}" role="tab" aria-controls="nexus-settings-panel-${instance}" aria-selected="${key === page}" tabindex="${key === page ? 0 : -1}" data-page="${key}">${escape(pageLabel(key))}</button>`
        ).join('');
      tabs.scrollLeft = previousScroll;
      content.setAttribute('aria-labelledby', `nexus-tab-${instance}-${page}`);
      tabs.querySelectorAll('button').forEach(button => {
        button.addEventListener('click', () => {
          page = button.dataset.page;
          activeCard = null;
          query = '';
          search.value = '';
          drawTabs();
          render();
          const current = tabs.querySelector(`[data-page="${page}"]`);
          current.focus({
            preventScroll: true
          });
          current.scrollIntoView({
            block: 'nearest',
            inline: 'nearest'
          });
        });
        button.addEventListener('keydown', event => {
          if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
          event.preventDefault();
          const index = pageOrder.indexOf(page);
          const next = event.key === 'Home' ? 0 : event.key === 'End' ? pageOrder.length - 1 : (
              index + (event.key === 'ArrowRight' ? 1 : -1) + pageOrder.length) % pageOrder
            .length;
          tabs.querySelector(`[data-page="${pageOrder[next]}"]`).click();
        });
      });
    }

    function countFor(card) {
      return card.id === 'COOLDOWN_HUD' && state['cooldowns.hudMode'] === 'LEGACY' ? 9 : card.count;
    }

    function render() {
      content.scrollTop = 0;
      if (activeCard) return renderDetail();
      const available = data.cards.filter(card => (query || page === 'ALL_SETTINGS' || card.page ===
        page) && (!query ||
        `${card.title} ${card.subtitle} ${card.rows.map(row => row.label).join(' ')}`.toLowerCase()
        .includes(query)));
      content.innerHTML = available.length ? `<div class="nexus-settings-grid ${page !== 'ALL_SETTINGS' && !query ? 'is-category-grid' : ''}">${available.map(card => `
        <article class="nexus-settings-card">
          <img class="nexus-settings-card-icon" src="${new URL(card.icon, base)}" alt="" loading="lazy">
          <h3>${escape(smallCaps(card.title))}</h3>
          <p class="nexus-settings-card-description">${escape(card.subtitle)}</p>
          <span class="nexus-settings-card-badge"><img src="${new URL('settings_card_hd.png', base)}" alt="">${escape(smallCaps(`${countFor(card)} Settings`))}</span>
          <button class="nexus-modern-button" type="button" data-card="${card.id}" aria-label="Configure ${escape(card.title)}">Configure</button>
        </article>`).join('')}</div>` : '<p class="nexus-settings-empty">No matching settings.</p>';
      content.querySelectorAll('[data-card]').forEach(button => {
        button.addEventListener('click', () => {
          activeCard = data.cards.find(card => card.id === button.dataset.card);
          returnFocus = activeCard.id;
          render();
          content.querySelector('.nexus-back').focus({
            preventScroll: true
          });
        });
      });
    }

    function visibleRows(card) {
      return card.rows.filter(row => {
        if (card.id !== 'COOLDOWN_HUD') return true;
        const radial = state['cooldowns.hudMode'] === 'CIRCULAR';
        if (row.label === 'Compact display') return !radial;
        const radialLabels = ['Radial HUD Style', 'Radial layout', 'Item-to-ring padding',
          'Progress ring thickness', 'Space between cooldowns', 'Inactive ring brightness',
          'Show radial item names', 'Show radial time remaining', 'Radial text position'
        ];
        return !radialLabels.includes(row.label) || radial;
      });
    }

    function optionsFor(row) {
      const options = choices[row.label] || row.options?.filter(option => !/^[A-Z_]+$/.test(option)) ||
        [];
      return options.length > 1 ? options : [];
    }

    function cycleValue(row, options) {
      const current = valueFor(row);
      if (row.label === 'Maximum visible rows') return String(state['cooldowns.maxRows']);
      if (row.optionMap && typeof current === 'number') return row.optionMap[current] || row
        .defaultOption || options[0];
      if (row.label === 'Cooldown HUD mode') return current === 'LEGACY' ? 'Legacy' : 'Radial';
      if (row.label === 'Radial layout') return state['cooldowns.circularVertical'] ? 'Vertical' :
        'Horizontal';
      if (row.label === 'Radial text position') {
        const currentPosition = state['cooldowns.circularTextPosition'] || 'BELOW';
        return currentPosition[0] + currentPosition.slice(1).toLowerCase();
      }
      if (typeof current === 'boolean') return current ? options[0] : options[1];
      if (typeof current === 'string' && options.includes(current)) return current;
      if (typeof current === 'number' && options.includes(String(current))) return String(current);
      return localValues.get(row.label) || options[0];
    }

    function renderDetail() {
      const rows = visibleRows(activeCard);
      content.innerHTML =
        `<div class="nexus-settings-detail"><button class="nexus-modern-button nexus-back" type="button">Back to ${escape(pageLabel(page))}</button><div data-setting-rows></div></div>`;
      const target = content.querySelector('[data-setting-rows]');
      content.querySelector('.nexus-back').addEventListener('click', () => {
        activeCard = null;
        render();
        content.querySelector(`[data-card="${returnFocus}"]`)?.focus({
          preventScroll: true
        });
      });
      rows.forEach((row, index) => {
        if (row.type === 'section') {
          const heading = document.createElement('h3');
          heading.textContent = smallCaps(row.label);
          target.append(heading);
          return;
        }
        const wrapper = document.createElement('div');
        wrapper.className = 'nexus-setting-row';
        const id = `nexus-setting-${instance}-${index}`;
        const label = document.createElement('label');
        label.htmlFor = id;
        label.textContent = row.label;
        const controls = document.createElement('div');
        controls.className = 'nexus-setting-control';
        let control;
        if (row.type === 'toggle') {
          control = document.createElement('input');
          control.type = 'checkbox';
          control.checked = Boolean(valueFor(row));
          control.addEventListener('change', () => saveValue(row, control.checked));
        } else if (['slider', 'intSlider'].includes(row.type)) {
          control = document.createElement('input');
          control.type = 'range';
          control.min = row.min;
          control.max = row.max;
          control.step = row.step;
          control.value = valueFor(row) ?? row.min;
          const output = document.createElement('output');
          output.htmlFor = id;
          output.textContent = Number(control.value).toFixed(row.type === 'intSlider' ? 0 : 2);
          control.addEventListener('input', () => {
            saveValue(row, Number(control.value));
            output.textContent = Number(control.value).toFixed(row.type === 'intSlider' ? 0 :
            2);
          });
          controls.append(output);
        } else {
          control = document.createElement('button');
          control.type = 'button';
          control.className = 'nexus-modern-button';
          const options = row.type === 'cycle' ? optionsFor(row) : [];
          control.textContent = options.length ? cycleValue(row, options) : row.label;
          if (options.length) {
            control.addEventListener('click', () => {
              const next = row.label === 'Maximum visible rows' ?
                String(state['cooldowns.maxRows'] >= 16 ? 4 : state['cooldowns.maxRows'] + 4) :
                options[(options.indexOf(cycleValue(row, options)) + 1) % options.length];
              localValues.set(row.label, next);
              if (row.label === 'Maximum visible rows') state['cooldowns.maxRows'] = Number(
                next);
              if (row.label === 'Cooldown HUD mode') state['cooldowns.hudMode'] = next ===
                'Radial' ? 'CIRCULAR' : 'LEGACY';
              else if (row.label === 'Radial layout') state['cooldowns.circularVertical'] =
                next === 'Vertical';
              else if (row.label === 'Radial text position') state[
                'cooldowns.circularTextPosition'] = next.toUpperCase();
              else if (row.optionMap && row.key) {
                const mapped = Object.entries(row.optionMap).find(([, value]) => value ===
                next);
                saveValue(row, mapped ? Number(mapped[0]) : 0);
              } else if (row.key && row.label !== 'Maximum visible rows') saveValue(row,
                typeof valueFor(row) === 'boolean' ? !valueFor(row) : next);
              const scroll = content.scrollTop;
              renderDetail();
              content.scrollTop = scroll;
              content.querySelector(`#${id}`)?.focus({
                preventScroll: true
              });
            });
          } else {
            control.disabled = true;
            control.title = 'Available in Minecraft. This website previews the settings interface.';
          }
        }
        control.id = id;
        control.setAttribute('aria-label', row.label);
        controls.prepend(control);
        wrapper.append(label, controls);
        target.append(wrapper);
      });
      if (!rows.length) target.innerHTML =
        '<p class="nexus-settings-empty">Live game data appears here in Minecraft.</p>';
    }
    search.addEventListener('input', () => {
      query = search.value.trim().toLowerCase();
      activeCard = null;
      render();
    });
    const homePosition = document.createComment('Embedded settings preview');
    viewport.before(homePosition);
    expand.addEventListener('click', () => {
      closed.hidden = true;
      dialog.append(viewport);
      dialog.showModal();
      const maxWidth = Math.min(1200, window.innerWidth * .96, (window.innerHeight * .95 - 60) *
        640 / 420);
      dialog.style.width = `${maxWidth}px`;
      resize();
    });
    dialog.querySelector('.nexus-close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('close', () => {
      homePosition.after(viewport);
      resize();
      expand.focus({
        preventScroll: true
      });
    });
    host.querySelector('.nexus-settings-done').addEventListener('click', () => {
      if (dialog.open) dialog.close();
      else closed.hidden = false;
    });
    host.querySelector('[data-reopen]').addEventListener('click', () => {
      closed.hidden = true;
    });
    drawTabs();
    render();
    resize();
  });
})();
