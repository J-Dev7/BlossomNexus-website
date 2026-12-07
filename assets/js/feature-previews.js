(() => {
  'use strict';
  const ROOT = new URL('../previews/', document.currentScript.src);
  const caps = 'ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡxʏᴢ';
  const smallCaps = value => Array.from(value.toLowerCase(), char => {
    const index = 'abcdefghijklmnopqrstuvwxyz'.indexOf(char);
    return index < 0 ? char : caps[index];
  }).join('');
  const HUDS = {
    jobs: ['Jobs Tracker', 'Segment and session money, XP, hourly rates, and lifetime totals.'],
    votes: ['Realm Votes', 'All four realms, with a sample piñata countdown and ongoing state.'],
    network: ['Network', 'FPS, ping, TPS, and connection information in one panel.'],
    coordinates: ['Coordinates', 'Position, facing direction, and biome.'],
    standaloneCoordinates: ['Standalone Coordinates', 'Separate X, Y, Z, biome, and facing widgets.'],
    standaloneMetrics: ['Standalone FPS / Ping / TPS', 'Compact performance widgets with Nexus icons.'],
    channels: ['Chat Channels', 'Visible channels, current chat, and quick-switch controls.'],
    advertisements: ['Advertisements', 'Selected message profile and time until it can be sent again.'],
    nearby: ['Nearby Items', 'Grouped nearby drops matching the configured item list.'],
    staff: ['Staff Online', 'A count-only example of the staff HUD.'],
    redstone: ['Redstone Limits', 'Sample component counts compared with the selected rank’s limits.'],
    vouchers: ['Piñata Vouchers', 'The number of vouchers received during an event.'],
    hotbar: ['Double Hotbar', 'A second inventory row above the vanilla hotbar.'],
    crosshair: ['Custom Crosshair', 'A configurable crosshair shown without a HUD panel.']
  };
  const text = (ctx, value, x, y, color = '#fff', align = 'left', bold = false) => {
    const face = /[\u1d00-\u1d7f\ua730\ua731]/.test(value) ? 'NexusSmallCaps' : 'monospace';
    ctx.font = `${bold ? 'bold ' : ''}9px ${face}`;
    ctx.textBaseline = 'top';
    ctx.textAlign = align;
    ctx.fillStyle = color;
    ctx.fillText(value, x, y);
  };

  function panel(ctx, width, height, title, economy = false) {
    ctx.fillStyle = economy ? 'rgba(86,86,91,.376)' : 'rgba(24,24,28,.455)';
    ctx.fillRect(2, 0, width - 4, 1);
    ctx.fillRect(1, 1, width - 2, height - 2);
    ctx.fillRect(2, height - 1, width - 4, 1);
    const y = economy ? 16 : 19;
    ctx.fillStyle = economy ? 'rgba(226,176,167,.322)' : 'rgba(226,176,167,.22)';
    ctx.fillRect(economy ? 6 : 1, y, width - (economy ? 12 : 2), 1);
    const gradient = ctx.createLinearGradient(width / 2 - 40, 0, width / 2 + 40, 0);
    gradient.addColorStop(0, '#00a2ff');
    gradient.addColorStop(.5, '#00e1f5');
    gradient.addColorStop(1, '#87f5ff');
    text(ctx, smallCaps(title), width / 2, 6, gradient, 'center', true);
  }

  function paintHud(ctx, kind, time = 0, assets = {}, talking = 'Public') {
    const dimensions = {
      jobs: [170, 107],
      votes: [142, 92],
      network: [174, 100],
      coordinates: [142, 67],
      standaloneCoordinates: [180, 110],
      standaloneMetrics: [120, 78],
      channels: [204, 103],
      advertisements: [174, 55],
      nearby: [184, 88],
      staff: [164, 45],
      redstone: [236, 115],
      vouchers: [180, 18],
      hotbar: [182, 46],
      crosshair: [100, 100]
    };
    const [w, h] = dimensions[kind] || dimensions.jobs;
    ctx.save();
    const scale = Math.min(2.5, 570 / w, 300 / h);
    ctx.translate((640 - w * scale) / 2, (360 - h * scale) / 2);
    ctx.scale(scale, scale);
    const pair = (label, value, y, color = '#55ddff') => {
      text(ctx, label, 10, y);
      text(ctx, value, w - 10, y, color, 'right');
    };
    const icon = (name, x, y, size = 16) => {
      const image = assets[name];
      if (image?.complete || image?.width) ctx.drawImage(image, x, y, size, size);
    };
    const money = number => number.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
    const progress = time / 1000;
    if (kind === 'jobs') {
      panel(ctx, w, h, 'Blossom Nexus', true);
      pair('Lifetime', `$${money(123450 + progress * 1.5)}`, 20, '#7cfe9b');
      pair('Seg: 12:34', 'Sess: 45:12', 35, '#bfc7d5');
      pair(`Seg: $${money(1842 + progress * 1.5)}`, '8.8K/hr', 54);
      pair(`Seg XP: ${(12480 + progress * 9).toFixed(0)}`, '59.6K/hr', 67);
      pair('Sess: $6,740.50', '8.9K/hr', 80);
      pair('Sess XP: 44,880', '59.5K/hr', 93);
    } else if (kind === 'votes') {
      panel(ctx, w, h, 'Realm Votes');
      const phase = Math.floor(time / 1000) % 48;
      const state = phase < 30 ? `Pinata ${30 - phase}s` : phase < 40 ? 'Ongoing' : '18/150';
      ['Spirit', 'Cherry', 'Lotus', 'Tulip'].forEach((realm, i) => pair(realm, i === 0 ? state : ['',
        '82/150', '121/150', '64/150'
      ][i], 25 + i * 15, i === 0 && phase < 40 ? `hsl(${time / 35 % 360} 90% 72%)` : '#55ddff'));
    } else if (kind === 'network') {
      panel(ctx, w, h, 'Network');
      [
        ['FPS', String(142 + Math.round(Math.sin(time / 900) * 4))],
        ['Ping', '38 ms'],
        ['TPS', '20.0'],
        ['Frame time', '7.04 ms'],
        ['Connection', 'Excellent']
      ].forEach((r, i) => pair(...r, 25 + i * 14));
    } else if (kind === 'coordinates') {
      panel(ctx, w, h, 'Coordinates');
      ['XYZ: 128 / -54 / 256', 'Facing: North', 'Biome: Cherry Grove'].forEach((r, i) => text(ctx, r, 10,
        23 + i * 13));
    } else if (kind === 'standaloneCoordinates' || kind === 'standaloneMetrics') {
      const rows = kind === 'standaloneCoordinates' ?
        [
          ['X', '128', '#ff6666'],
          ['Y', '-54', '#66ee88'],
          ['Z', '256', '#66ccff'],
          ['hud_biome_hd', 'Cherry Grove', '#fff'],
          ['hud_facing_hd', 'North', '#fff']
        ] :
        [
          ['hud_fps_hd', '144 FPS', '#55ff88'],
          ['hud_wifi_hd', '38 ms', '#55ff88'],
          ['hud_tps_hd', '20.0 TPS', '#55ff88']
        ];
      rows.forEach(([label, value, color], i) => {
        ctx.fillStyle = 'rgba(17,17,20,.48)';
        ctx.fillRect(0, i * 22, 18, 18);
        ctx.fillRect(20, i * 22, w - 20, 18);
        if (label.startsWith('hud')) icon(label, 3, i * 22 + 3, 12);
        else text(ctx, smallCaps(label), 9, i * 22 + 5, color, 'center');
        text(ctx, value, 25, i * 22 + 5, color);
      });
    } else if (kind === 'channels') {
      panel(ctx, w, h, 'Chat Channels');
      ['Public', 'Marry', 'Party', 'All'].forEach((name, i) => text(ctx, name, 10 + i * 49, 27, '#55ff88'));
      text(ctx, 'Current chat:', 10, 45, '#aaa');
      text(ctx, talking, 89, 45, '#55ff88');
      text(ctx, 'All channels', 10, 60, '#aaa');
      ['Public', 'Marry', 'Party'].forEach((name, i) => {
        ctx.fillStyle = talking === name ? '#3c6570' : '#242733';
        ctx.fillRect(10 + i * 62, 78, 58, 17);
        text(ctx, name, 39 + i * 62, 82, '#fff', 'center');
      });
    } else if (kind === 'advertisements') {
      panel(ctx, w, h, 'Advertisements');
      text(ctx, 'Profile:', 10, 26, '#aaa');
      text(ctx, 'Shop', 58, 26, '#55ddff');
      text(ctx, 'Available in 12m 30s', 10, 40, '#ffaa44');
    } else if (kind === 'nearby') {
      panel(ctx, w, h, 'Nearby Items');
      [
        ['fairy-pickaxe', 'Fairy Pickaxe'],
        ['fairy-sword', 'Fairy Sword'],
        ['fairy-axe', 'Fairy Axe']
      ].forEach(([image, label], i) => {
        icon(image, 10, 21 + i * 20);
        text(ctx, label, 32, 25 + i * 20);
      });
    } else if (kind === 'staff') {
      panel(ctx, w, h, 'Staff Online');
      pair('Online staff', '3', 25, '#55ff88');
    } else if (kind === 'redstone') {
      panel(ctx, w, h, 'Redstone Limits');
      [
        ['Hoppers', '16 / 48'],
        ['Pistons', '8 / 24'],
        ['Observers', '12 / 32'],
        ['Dispensers', '4 / 16']
      ].forEach((r, i) => pair(...r, 25 + i * 20));
    } else if (kind === 'vouchers') {
      ctx.fillStyle = 'rgba(24,24,28,.455)';
      ctx.fillRect(1, 0, w - 2, 18);
      text(ctx, 'Pinata Vouchers: 4', 7, 5);
    } else if (kind === 'hotbar') {
      for (let row = 0; row < 2; row++)
        for (let slot = 0; slot < 9; slot++) {
          ctx.fillStyle = '#111114aa';
          ctx.fillRect(2 + slot * 20, row * 24, 19, 22);
          ctx.strokeStyle = slot === 0 ? '#87f5ff' : '#6d6d74';
          ctx.strokeRect(2 + slot * 20 + .5, row * 24 + .5, 18, 21);
          if (slot < 3) icon(['fairy-pickaxe', 'fairy-sword', 'fairy-axe'][slot], 3 + slot * 20, row * 24 +
            3);
        }
    } else if (kind === 'crosshair') {
      ctx.strokeStyle = '#55ddee';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(50, 32);
      ctx.lineTo(50, 44);
      ctx.moveTo(50, 56);
      ctx.lineTo(50, 68);
      ctx.moveTo(32, 50);
      ctx.lineTo(44, 50);
      ctx.moveTo(56, 50);
      ctx.lineTo(68, 50);
      ctx.stroke();
      ctx.fillStyle = '#fff';
      ctx.fillRect(49, 49, 2, 2);
    }
    ctx.restore();
  }
  window.NexusPreviewPainters = {
    HUDS,
    paintHud
  };

  document.querySelectorAll('[data-nexus-mining]').forEach(host => {
    host.classList.add('nexus-interactive');
    const modes = {
      overworld: {
        title: 'Overworld Mode',
        labels: ['Clean Deepslate', 'Diamond Ore', 'Emerald Ore', 'Gold Ore'],
        description: 'Clean Deepslate and apparent ore textures improve contrast, making ores easier to spot in tunnels.',
        shared: 'Transparent lava and removed block-break particles keep the view clear. Liquid fog and the fire overlay are hidden.'
      },
      nether: {
        title: 'Nether Mode',
        labels: ['Visible Ancient Debris'],
        description: 'Visible Ancient Debris improves debris contrast while mining in the Nether.',
        shared: 'Transparent lava and removed block-break particles improve visibility. Liquid fog and the fire overlay are hidden.'
      }
    };
    let mode = 'overworld';

    function render() {
      const current = modes[mode];
      host.innerHTML =
        `<div class="nexus-demo-controls" role="group" aria-label="Mining Mode"><button type="button" data-mining="overworld" aria-pressed="${mode === 'overworld'}">Overworld</button><button type="button" data-mining="nether" aria-pressed="${mode === 'nether'}">Nether</button></div><img class="nexus-mining-art" src="${new URL(`mining-${mode}.png`,ROOT)}" alt="Illustration of the ${current.labels.join(', ')} textures used by ${current.title}"><div class="nexus-mining-labels">${current.labels.map(label=>`<span>${label}</span>`).join('')}</div><div class="nexus-mining-copy"><h4>${current.title}</h4><p>${current.description}</p><p>${current.shared}</p></div><p class="nexus-demo-caption">Texture illustration · Visibility changes do not change block behavior or lava damage.</p>`;
      host.querySelectorAll('[data-mining]').forEach(button => button.addEventListener('click', () => {
        mode = button.dataset.mining;
        render();
        host.querySelector(`[data-mining="${mode}"]`).focus({
          preventScroll: true
        });
      }));
    }
    render();
  });

  document.querySelectorAll('[data-nexus-huds]').forEach(host => {
    host.classList.add('nexus-interactive', 'nexus-hud-gallery');
    host.innerHTML =
      `<div class="nexus-demo-controls"><label>Choose a HUD <select aria-label="Choose a Nexus HUD">${Object.entries(HUDS).map(([key,value])=>`<option value="${key}">${value[0]}</option>`).join('')}</select></label><button type="button" data-hud-pause>Pause</button></div><div class="nexus-demo-stage"><canvas role="img" aria-label="Jobs Tracker HUD with sample data"></canvas></div><div class="nexus-demo-controls" data-channel-controls hidden><button type="button" data-channel="Public">Public</button><button type="button" data-channel="Marry">Marry</button><button type="button" data-channel="Party">Party</button></div><p class="nexus-demo-caption" data-hud-description></p><p class="nexus-demo-caption">Sample values · Cooldown layouts are demonstrated on the Home page.</p>`;
    const canvas = host.querySelector('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const select = host.querySelector('select');
    let kind = 'jobs';
    let talking = 'Public';
    let elapsed = 0;
    let last = 0;
    let visible = true;
    let paused = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const assets = {};
    ['fairy-pickaxe', 'fairy-sword', 'fairy-axe', 'hud_fps_hd', 'hud_wifi_hd', 'hud_tps_hd',
      'hud_biome_hd', 'hud_facing_hd'
    ].forEach(name => {
      const image = new Image();
      image.onload = draw;
      image.src = new URL(name + '.png', ROOT);
      assets[name] = image;
    });

    function draw() {
      const bounds = canvas.getBoundingClientRect();
      if (!bounds.width) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 3);
      const width = Math.round(bounds.width * ratio);
      const height = Math.round(bounds.height * ratio);
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      ctx.setTransform(canvas.width / 640, 0, 0, canvas.height / 360, 0, 0);
      ctx.clearRect(0, 0, 640, 360);
      paintHud(ctx, kind, elapsed, assets, talking);
    }

    function update() {
      host.querySelector('[data-hud-description]').textContent = HUDS[kind][1];
      canvas.setAttribute('aria-label', `${HUDS[kind][0]} HUD with sample data`);
      host.querySelector('[data-channel-controls]').hidden = kind !== 'channels';
      draw();
    }
    select.addEventListener('change', () => {
      kind = select.value;
      update();
    });
    const pause = host.querySelector('[data-hud-pause]');
    const sync = () => pause.textContent = paused ? 'Play' : 'Pause';
    sync();
    pause.addEventListener('click', () => {
      paused = !paused;
      last = 0;
      sync();
    });
    host.querySelectorAll('[data-channel]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.channel === talking));
      button.addEventListener('click', () => {
        talking = button.dataset.channel;
        host.querySelectorAll('[data-channel]').forEach(control => control.setAttribute(
          'aria-pressed', String(control === button)));
        draw();
      });
    });
    document.fonts?.load('9px NexusSmallCaps').then(draw);
    new ResizeObserver(draw).observe(canvas);
    new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting;
      last = 0;
    }).observe(host);

    function frame(time) {
      if (!host.isConnected) return;
      if (!paused && visible && !document.hidden) {
        if (last) elapsed += Math.min(time - last, 100);
        draw();
      }
      last = time;
      requestAnimationFrame(frame);
    }
    update();
    requestAnimationFrame(frame);
  });

  document.querySelectorAll('[data-nexus-toasts]').forEach(host => {
    host.classList.add('nexus-interactive');
    host.innerHTML =
      '<div class="nexus-demo-controls"><label>Notification <select aria-label="Choose a Nexus toast"><option value="message">Private message</option><option value="job">Job level up</option><option value="payment">Payment received</option><option value="mining">Mining Mode updated</option><option value="cooldowns">Cooldown data update</option><option value="cosmetics">Cosmetics update</option><option value="redstone">Redstone limits update</option></select></label><button type="button" data-toast-replay>Replay</button></div><div class="nexus-toast-stage"><div class="nexus-toast-frame" data-toast-frame></div><p class="nexus-toast-status" role="status"></p></div><div class="nexus-toast-reply" hidden><input aria-label="Example reply" placeholder="Type an example reply…"></div><p class="nexus-demo-caption">Interactive notification examples · Messages, payments, and downloads are simulated.</p>';
    const select = host.querySelector('select');
    const frame = host.querySelector('[data-toast-frame]');
    const status = host.querySelector('.nexus-toast-status');
    let timer;
    let type = 'message';
    let expanded = false;
    new ResizeObserver(() => {
      frame.style.setProperty('--nexus-toast-scale', Math.min(1.75, Math.max(.7, (frame
        .getBoundingClientRect().width - 32) / 280)));
    }).observe(frame);
    const icon = name => new URL(name + '.png', ROOT).href;
    const data = {
      message: {
        title: 'Message from NexusPlayer:',
        body: 'Your new cosmetic loadout looks great!',
        icon: 'catalog_info'
      },
      job: {
        title: 'Job Level Up!',
        body: 'Miner Job',
        detail: 'Reached Level 100',
        icon: 'fairy-pickaxe'
      },
      payment: {
        title: 'Payment Received',
        body: 'From NexusPlayer',
        detail: '+$25,000.00',
        icon: 'catalog_success'
      },
      mining: {
        title: 'Mining Mode Updated',
        body: 'Overworld resources finished reloading.',
        icon: 'catalog_success'
      },
      cooldowns: {
        title: 'Cooldown Data Update Available',
        body: 'Version 1.0.4 · 12.0 KB',
        icon: 'catalog_info'
      },
      cosmetics: {
        title: 'Cosmetics Update Available',
        body: 'Version 4 · New cosmetic release',
        icon: 'catalog_info'
      },
      redstone: {
        title: 'Redstone Limits Update Available',
        body: 'Updated component limits available',
        icon: 'catalog_info'
      }
    };

    function render() {
      clearTimeout(timer);
      expanded = false;
      const item = data[type];
      status.textContent = '';
      host.querySelector('.nexus-toast-reply').hidden = true;
      const update = ['cooldowns', 'cosmetics', 'redstone'].includes(type);
      const actions = type === 'message' ?
        '<button type="button" data-toast-preview>Preview</button><button type="button" data-toast-reply>Reply</button>' :
        update ?
        '<button type="button" data-toast-download>Download</button><button type="button" data-toast-later>Later</button>' :
        '';
      frame.innerHTML =
        `<div class="nexus-toast-scale"><article class="nexus-toast ${type}"><img src="${icon(item.icon)}" alt=""><h4>${item.title}</h4>${item.detail?'<div class="nexus-toast-divider"></div>':''}<p>${item.body}</p>${item.detail?`<p class="nexus-toast-green">${item.detail}</p>`:''}${actions?`<div class="nexus-toast-actions">${actions}</div>`:''}${!update?'<button type="button" data-toast-close aria-label="Dismiss sample notification">×</button>':''}</article></div>`;
      frame.querySelector('[data-toast-close]')?.addEventListener('click', () => {
        frame.innerHTML = '';
        status.textContent = 'Sample notification dismissed. Replay to show it again.';
      });
      frame.querySelector('[data-toast-preview]')?.addEventListener('click', () => {
        expanded = !expanded;
        frame.querySelector('p').textContent = expanded ?
          'Your new cosmetic loadout looks great! Let’s meet in Spirit after the next piñata event.' :
          'Your new cosmetic loadout looks great!';
        status.textContent = expanded ? 'Expanded message preview.' : '';
      });
      frame.querySelector('[data-toast-reply]')?.addEventListener('click', () => {
        const reply = host.querySelector('.nexus-toast-reply');
        reply.hidden = false;
        reply.querySelector('input').focus();
        status.textContent = 'Example reply only — nothing is sent.';
      });
      frame.querySelector('[data-toast-later]')?.addEventListener('click', () => {
        frame.innerHTML = '';
        status.textContent = 'Sample update postponed. Replay to show it again.';
      });
      frame.querySelector('[data-toast-download]')?.addEventListener('click', () => {
        frame.querySelector('.nexus-toast-actions').remove();
        frame.querySelector('h4').textContent = 'Downloading…';
        status.textContent = 'Simulating the update notification — no files are downloaded.';
        timer = setTimeout(() => {
          const toast = frame.querySelector('article');
          if (!toast) return;
          toast.classList.add('success');
          toast.querySelector('h4').textContent = type === 'cosmetics' ? 'Cosmetics Updated' :
            type === 'redstone' ? 'Redstone Limits Updated' : 'Cooldown Data Updated';
          toast.querySelector('p').textContent = 'Sample update complete.';
          toast.querySelector('img').src = icon('catalog_success');
        }, 1600);
      });
    }
    select.addEventListener('change', () => {
      type = select.value;
      render();
    });
    host.querySelector('[data-toast-replay]').addEventListener('click', render);
    render();
  });
})();
