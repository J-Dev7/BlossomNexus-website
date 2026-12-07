(() => {
  'use strict';
  const root = new URL('../previews/cosmetics/', document.currentScript.src);
  const items = [{
    "id": "demon-horns",
    "name": "Demon Horns",
    "category": "HEAD",
    "description": "A crown for those who never needed permission to rule the shadows.",
    "unlocked": true
  }, {
    "id": "witch-hat",
    "name": "Witch Hat",
    "category": "HEAD",
    "description": "Stitched beneath a moonless sky, its brim still whispers spells its first witch forgot.",
    "unlocked": true
  }, {
    "id": "soulreaper-green-chestplate",
    "name": "Soulreaper Green Chestplate",
    "category": "TORSO",
    "description": "Forged where the last light fades, this relic answers only to souls unafraid of the dark.",
    "unlocked": true
  }, {
    "id": "soulreaper-green-leggings",
    "name": "Soulreaper Green Leggings",
    "category": "PANTS",
    "description": "Forged where the last light fades, this relic answers only to souls unafraid of the dark.",
    "unlocked": true
  }, {
    "id": "soulreaper-green-boots",
    "name": "Soulreaper Green Boots",
    "category": "SHOES",
    "description": "Forged where the last light fades, this relic answers only to souls unafraid of the dark.",
    "unlocked": true
  }, {
    "id": "angel-wings",
    "name": "Angel Wings",
    "category": "BACK",
    "description": "Woven from dawnlight and celestial grace, these wings carry the pure of heart beyond the clouds.",
    "unlocked": true
  }, {
    "id": "boy-backpack",
    "name": "Boy Backpack",
    "category": "BACKPACK",
    "description": "A classic blue Back-to-School backpack.",
    "unlocked": true
  }, {
    "id": "girl-backpack",
    "name": "Girl Backpack",
    "category": "BACKPACK",
    "description": "A colorful pink Back-to-School backpack.",
    "unlocked": true
  }, {
    "id": "beta-tester",
    "name": "Beta Tester",
    "category": "NAMETAG",
    "description": "Permanent exclusive cosmetic nametag for Nexus beta testers.",
    "unlocked": false
  }, {
    "id": "soulreaper-green-pickaxe",
    "name": "Soulreaper Green Pickaxe",
    "category": "SKIN_PICKAXE",
    "description": "Forged where the last light fades, this relic answers only to souls unafraid of the dark.",
    "unlocked": true
  }, {
    "id": "soulreaper-green-shovel",
    "name": "Soulreaper Green Shovel",
    "category": "SKIN_SHOVEL",
    "description": "Forged where the last light fades, this relic answers only to souls unafraid of the dark.",
    "unlocked": true
  }, {
    "id": "soulreaper-green-axe",
    "name": "Soulreaper Green Axe",
    "category": "SKIN_AXE",
    "description": "Forged where the last light fades, this relic answers only to souls unafraid of the dark.",
    "unlocked": true
  }, {
    "id": "soulreaper-green-hoe",
    "name": "Soulreaper Green Hoe",
    "category": "SKIN_HOE",
    "description": "Forged where the last light fades, this relic answers only to souls unafraid of the dark.",
    "unlocked": true
  }, {
    "id": "soulreaper-green-sword",
    "name": "Soulreaper Green Sword",
    "category": "SKIN_SWORD",
    "description": "Forged where the last light fades, this relic answers only to souls unafraid of the dark.",
    "unlocked": true
  }, {
    "id": "fairy-bow",
    "name": "Fairy Bow",
    "category": "SKIN_BOW",
    "description": "Woven from moonlit petals and ancient fairy magic, this relic carries the quiet power of the enchanted wilds.",
    "unlocked": false
  }, {
    "id": "fairy-crossbow",
    "name": "Fairy Crossbow",
    "category": "SKIN_CROSSBOW",
    "description": "Woven from moonlit petals and ancient fairy magic, this relic carries the quiet power of the enchanted wilds.",
    "unlocked": false
  }, {
    "id": "fairy-fishing-rod",
    "name": "Fairy Fishing Rod",
    "category": "SKIN_FISHING_ROD",
    "description": "Woven from moonlit petals and ancient fairy magic, this relic carries the quiet power of the enchanted wilds.",
    "unlocked": false
  }, {
    "id": "fairy-shield",
    "name": "Fairy Shield",
    "category": "SKIN_SHIELD",
    "description": "Woven from moonlit petals and ancient fairy magic, this relic carries the quiet power of the enchanted wilds.",
    "unlocked": false
  }];
  const categories = {
    "HEAD": {
      "title": "Hats",
      "subtitle": "Hats cosmetics"
    },
    "TORSO": {
      "title": "Torso",
      "subtitle": "Torso cosmetics"
    },
    "PANTS": {
      "title": "Pants",
      "subtitle": "Pants cosmetics"
    },
    "SHOES": {
      "title": "Shoes",
      "subtitle": "Shoes cosmetics"
    },
    "BACK": {
      "title": "Wings",
      "subtitle": "Wings cosmetics"
    },
    "BACKPACK": {
      "title": "Backpacks",
      "subtitle": "Backpacks cosmetics"
    },
    "NAMETAG": {
      "title": "Nametags",
      "subtitle": "Nametags cosmetics"
    },
    "SKIN_PICKAXE": {
      "title": "Pickaxe",
      "subtitle": "Pickaxe cosmetics"
    },
    "SKIN_SHOVEL": {
      "title": "Shovel",
      "subtitle": "Shovel cosmetics"
    },
    "SKIN_AXE": {
      "title": "Axe",
      "subtitle": "Axe cosmetics"
    },
    "SKIN_HOE": {
      "title": "Hoe",
      "subtitle": "Hoe cosmetics"
    },
    "SKIN_SWORD": {
      "title": "Sword",
      "subtitle": "Sword cosmetics"
    },
    "SKIN_MACE": {
      "title": "Mace",
      "subtitle": "Mace cosmetics"
    },
    "SKIN_BOW": {
      "title": "Bow",
      "subtitle": "Bow cosmetics"
    },
    "SKIN_CROSSBOW": {
      "title": "Crossbow",
      "subtitle": "Crossbow cosmetics"
    },
    "SKIN_FISHING_ROD": {
      "title": "Fishing Rod",
      "subtitle": "Fishing Rod cosmetics"
    },
    "SKIN_SHIELD": {
      "title": "Shields",
      "subtitle": "Shields cosmetics"
    }
  };
  const caps = 'ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡxʏᴢ';
  const smallCaps = value => Array.from(value.toLowerCase(), char => {
    const index = 'abcdefghijklmnopqrstuvwxyz'.indexOf(char);
    return index < 0 ? char : caps[index];
  }).join('');
  const image = id => new URL(`${id}.png`, root).href;

  document.querySelectorAll('[data-nexus-cosmetics]').forEach((host, instance) => {
    let category = 'BACKPACK';
    let selected = items.find(item => item.category === category);
    const favorites = new Set();
    const equipped = {
      HEAD: null,
      BACKPACK: null
    };
    host.classList.add('nexus-cosmetics-preview');
    host.innerHTML = `
      <div class="nexus-cosmetics-toolbar"><span>Explore Nexus Cosmetics</span><button type="button" data-cosmetics-expand>Expand ↗</button></div>
      <div class="nexus-cosmetics-viewport">
        <section class="nexus-cosmetics-screen" aria-label="Interactive Nexus Cosmetics preview">
          <aside class="nexus-cosmetics-sidebar">
            <div class="nexus-cosmetics-brand"><img src="${image('nexus-petal')}" alt=""><span>${smallCaps('Nexus Cosmetics')}</span></div>
            <div class="nexus-cosmetics-group-label">${smallCaps('Cosmetics')}</div>
            <div role="tablist" aria-label="Cosmetic categories" aria-orientation="vertical" data-cosmetics-tabs></div>
          </aside>
          <header class="nexus-cosmetics-header"><h4></h4><p></p><span class="nexus-cosmetics-demo-label">Website preview</span></header>
          <div class="nexus-cosmetics-grid" id="nexus-cosmetics-grid-${instance}" role="tabpanel" aria-label="Backpacks" data-cosmetics-grid></div>
          <div class="nexus-cosmetics-details" aria-label="Selected cosmetic details" data-cosmetics-details></div>
          <footer class="nexus-cosmetics-footer">Favorites appear first in every category</footer>
        </section>
      </div>
      <p class="nexus-cosmetics-caption">17 categories · Scroll the sidebar or expand. Selected public catalog examples; ownership and equipment are simulated locally.</p>
      <p class="nexus-cosmetics-status" role="status" aria-live="polite"></p>`;
    const viewport = host.querySelector('.nexus-cosmetics-viewport');
    const screen = host.querySelector('.nexus-cosmetics-screen');
    const tabs = host.querySelector('[data-cosmetics-tabs]');
    const grid = host.querySelector('[data-cosmetics-grid]');
    const details = host.querySelector('[data-cosmetics-details]');
    const status = host.querySelector('.nexus-cosmetics-status');
    const expand = host.querySelector('[data-cosmetics-expand]');
    const home = document.createComment('Embedded Cosmetics preview');
    viewport.before(home);
    const dialog = document.createElement('dialog');
    dialog.className = 'nexus-cosmetics-preview nexus-cosmetics-dialog';
    dialog.setAttribute('aria-label', 'Expanded Nexus Cosmetics preview');
    dialog.innerHTML =
      '<div class="nexus-cosmetics-toolbar"><span>Nexus Cosmetics · Selected cosmetics</span><button type="button" data-cosmetics-close>Close ✕</button></div>';
    host.append(dialog);

    function resize() {
      const scale = viewport.getBoundingClientRect().width / 600;
      screen.style.setProperty('--nexus-cosmetics-scale', scale);
      viewport.style.height = `${370 * scale}px`;
    }
    new ResizeObserver(resize).observe(viewport);

    function renderTabs() {
      tabs.innerHTML = Object.entries(categories).map(([id, info]) => `
        <button type="button" role="tab" aria-selected="${id === category}" tabindex="${id === category ? 0 : -1}" aria-controls="nexus-cosmetics-grid-${instance}" data-cosmetics-category="${id}">
          <span aria-hidden="true">◇</span><span>${info.title}</span><span class="nexus-cosmetics-count">${items.filter(item => item.category === id).length}</span>
        </button>`).join('');
      tabs.querySelectorAll('[data-cosmetics-category]').forEach(button => {
        button.addEventListener('click', () => {
          category = button.dataset.cosmeticsCategory;
          selected = orderedItems()[0];
          render();
          tabs.querySelector(`[data-cosmetics-category="${category}"]`).scrollIntoView?.({
            block: 'nearest'
          });
          tabs.querySelector(`[data-cosmetics-category="${category}"]`).focus({
            preventScroll: true
          });
        });
        button.addEventListener('keydown', event => {
          if (!['ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key)) return;
          event.preventDefault();
          const keys = Object.keys(categories);
          const index = keys.indexOf(category);
          const next = event.key === 'Home' ? keys[0] : event.key === 'End' ? keys.at(-1) : keys[(index + (event.key === 'ArrowDown' ? 1 : -1) + keys.length) % keys.length];
          tabs.querySelector(`[data-cosmetics-category="${next}"]`).click();
        });
      });
    }

    function orderedItems() {
      return items.filter(item => item.category === category).sort((a, b) => Number(favorites.has(b
        .id)) - Number(favorites.has(a.id)) || a.name.localeCompare(b.name));
    }

    function render() {
      renderTabs();
      const info = categories[category];
      host.querySelector('.nexus-cosmetics-header h4').textContent = info.title;
      host.querySelector('.nexus-cosmetics-header p').textContent = info.subtitle;
      grid.setAttribute('aria-label', info.title);
      grid.innerHTML = orderedItems().map(item => {
        const wearing = equipped[item.category] === item.id;
        return `<article class="nexus-cosmetic-card ${wearing ? 'is-equipped' : ''} ${!item.unlocked ? 'is-locked' : ''}">
          <button type="button" class="nexus-cosmetic-select" data-cosmetic="${item.id}" aria-pressed="${wearing}" aria-label="${wearing ? 'Unequip' : 'Equip'} ${item.name} in preview">
            <span class="nexus-cosmetic-art">${item.category === 'NAMETAG' ? '<span class="nexus-nametag">ʙᴇᴛᴀ ᴛᴇѕᴛᴇʀ</span>' : `<img src="${image(item.id)}" alt="${item.name}">`}</span>
            <span class="nexus-cosmetic-name">${item.name}</span>
            <span class="nexus-cosmetic-ownership">${smallCaps(item.unlocked ? 'Unlocked' : 'Locked')}</span>
            <span class="nexus-cosmetic-state">${smallCaps(!item.unlocked ? 'Locked' : wearing ? (category.startsWith('SKIN_') ? 'Assigned' : 'Equipped') : 'Unequipped')}</span>
          </button>
          <button type="button" class="nexus-cosmetic-favorite" data-cosmetic-favorite="${item.id}" aria-pressed="${favorites.has(item.id)}" aria-label="${favorites.has(item.id) ? 'Unfavorite' : 'Favorite'} ${item.name}">${favorites.has(item.id) ? '★' : '☆'}</button>
        </article>`;
      }).join('');
      if (!orderedItems().length) grid.innerHTML = '<p class="nexus-empty">No public Mace examples are available.</p>';
      grid.querySelectorAll('[data-cosmetic]').forEach(button => button.addEventListener('click',
        () => {
          selected = items.find(item => item.id === button.dataset.cosmetic);
          if (!selected.unlocked) {
            status.textContent = `${selected.name} is a locked catalog example. This preview does not unlock cosmetics.`;
            render();
            return;
          }
          const wearing = equipped[selected.category] === selected.id;
          equipped[selected.category] = wearing ? null : selected.id;
          status.textContent =
            `${selected.name} ${wearing ? 'unequipped' : 'equipped'} in this preview.`;
          render();
          grid.querySelector(`[data-cosmetic="${selected.id}"]`).focus({
            preventScroll: true
          });
        }));
      grid.querySelectorAll('[data-cosmetic-favorite]').forEach(button => button.addEventListener(
        'click', () => {
          const id = button.dataset.cosmeticFavorite;
          if (favorites.has(id)) favorites.delete(id);
          else favorites.add(id);
          status.textContent =
            `${items.find(item => item.id === id).name} ${favorites.has(id) ? 'added to' : 'removed from'} preview favorites.`;
          render();
          grid.querySelector(`[data-cosmetic-favorite="${id}"]`).focus({
            preventScroll: true
          });
        }));
      if (!selected) {
        details.innerHTML = '<h5>Mace cosmetics</h5><p>This category is part of Nexus. No public example is included in this showcase.</p>';
        return;
      }
      details.innerHTML =
        `${selected.category === 'NAMETAG' ? '<span class="nexus-nametag">ʙᴇᴛᴀ ᴛᴇѕᴛᴇʀ</span>' : `<img src="${image(selected.id)}" alt="">`}<h5>${selected.name}</h5><p>${selected.description}</p><p class="nexus-cosmetics-hint">${!selected.unlocked ? 'Locked catalog example · Cannot equip here' : equipped[selected.category] === selected.id ? 'Equipped in preview · Click again to unequip' : 'Click its card to equip in preview'}</p>`;
    }

    expand.addEventListener('click', () => {
      dialog.append(viewport);
      dialog.showModal();
      dialog.style.width =
        `${Math.min(1000, window.innerWidth * .96, (window.innerHeight * .95 - 50) * 600 / 370)}px`;
      resize();
    });
    dialog.querySelector('[data-cosmetics-close]').addEventListener('click', () => dialog.close());
    dialog.addEventListener('close', () => {
      home.after(viewport);
      resize();
      expand.focus({
        preventScroll: true
      });
    });
    render();
    resize();
  });
})();
