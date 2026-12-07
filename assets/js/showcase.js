(() => {
  'use strict';

  // Geometry and colors follow HudRenderer.java and ModConfig.java (11-14-26).
  // Flattened Fairy cosmetic renders use simulated timers, not server cooldown rules.
  const ROOT = new URL('../previews/', document.currentScript.src);
  const READY = '#55ff88';
  const WAITING = '#c9c9d9';
  const SMALL_CAPS = 'ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡxʏᴢ';
  const smallCaps = value => Array.from(value.toLowerCase(), char => {
    const index = 'abcdefghijklmnopqrstuvwxyz'.indexOf(char);
    return index < 0 ? char : SMALL_CAPS[index];
  }).join('');
  const formatDuration = ms => {
    const seconds = Math.ceil(Math.max(0, ms) / 1000);
    return seconds >= 60 ? `${Math.floor(seconds / 60)}m ${seconds % 60}s` : `${seconds}s`;
  };

  document.querySelectorAll('[data-nexus-showcase]').forEach((host, hostIndex) => {
    host.classList.add('nexus-showcase');
    host.innerHTML =
      `
      <div class="nexus-stage">
        <canvas role="img" aria-label="Nexus cooldown layout demonstration with sample tool icons and timers"></canvas>
      </div>
      <div class="nexus-controls" role="group" aria-label="Cooldown layout">
        <button type="button" data-mode="circular" aria-pressed="true">Circular</button>
        <button type="button" data-mode="full" aria-pressed="false">Full</button>
        <button type="button" data-mode="compact" aria-pressed="false">Compact</button>
        <button type="button" data-pause>Pause</button>
        <button type="button" data-replay>Replay</button>
      </div>
      <p class="nexus-caption"><strong>Cooldown HUD preview</strong> · Fairy cosmetic skins with simulated timers.</p>`;

    const canvas = host.querySelector('canvas');
    const context = canvas.getContext('2d');
    if (!context) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let paused = reducedMotion.matches;
    let mode = 'circular';
    let elapsed = 0;
    let lastTime = 0;
    let visible = true;
    const rows = [{
      label: 'Fairy Pickaxe',
      color: '#e9d8a5',
      remaining: 6000,
      total: 20000,
      icon: 'fairy-pickaxe'
    }, {
      label: 'Fairy Sword',
      color: '#fff1bd',
      remaining: 0,
      total: 7000,
      icon: 'fairy-sword'
    }, {
      label: 'Fairy Axe',
      color: '#e7cd8a',
      remaining: 11000,
      total: 17000,
      icon: 'fairy-axe'
    }];
    rows.forEach(row => {
      row.image = new Image();
      row.image.onload = () => draw();
      row.image.src = new URL(`${row.icon}.png`, ROOT).href;
    });

    function text(value, x, y, color = '#fff', align = 'left', bold = false) {
      const face = /[\u1d00-\u1d7f\ua730\ua731]/.test(value) ? 'NexusSmallCaps' : 'monospace';
      context.font = `${bold ? 'bold ' : ''}9px ${face}`;
      context.textBaseline = 'top';
      context.textAlign = align;
      context.fillStyle = color;
      context.fillText(value, x, y);
    }

    function panel(width, height) {
      // The game clips the first and last rows by two logical pixels.
      context.fillStyle = 'rgba(24,24,28,0.4549)';
      context.fillRect(2, 0, width - 4, 1);
      context.fillRect(1, 1, width - 2, height - 2);
      context.fillRect(2, height - 1, width - 4, 1);
      context.fillStyle = 'rgba(226,176,167,0.2196)';
      context.fillRect(1, 19, width - 2, 1);
      const gradient = context.createLinearGradient(width / 2 - 32, 0, width / 2 + 32, 0);
      gradient.addColorStop(0, '#00a2ff');
      gradient.addColorStop(0.5, '#00e1f5');
      gradient.addColorStop(1, '#87f5ff');
      text(smallCaps('COOLDOWNS'), width / 2, 6, gradient, 'center', true);
    }

    function item(row, x, y, dimmed) {
      context.save();
      context.imageSmoothingEnabled = false;
      context.globalAlpha = dimmed ? 0.55 : 1;
      if (row.image.complete && row.image.naturalWidth) context.drawImage(row.image, x, y, 16, 16);
      context.restore();
    }

    function draw() {
      const bounds = canvas.getBoundingClientRect();
      if (!bounds.width) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 3);
      const pixelWidth = Math.round(bounds.width * ratio);
      const pixelHeight = Math.round(bounds.height * ratio);
      if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
        canvas.width = pixelWidth;
        canvas.height = pixelHeight;
      }
      context.setTransform(canvas.width / 320, 0, 0, canvas.height / 200, 0, 0);
      context.clearRect(0, 0, 320, 200);
      const cycle = elapsed % 24000;
      const currentRows = rows.map(row => ({
        ...row,
        ms: Math.max(0, row.remaining - cycle)
      }));
      const width = mode === 'full' ? 190 : mode === 'compact' ? 110 : 150;
      const height = mode === 'circular' ? 83 : 90;
      context.save();
      context.translate((320 - width) / 2, (200 - height) / 2);
      panel(width, height);
      currentRows.forEach((row, index) => {
        const ready = row.ms <= 0;
        const label = ready ? 'READY' : formatDuration(row.ms);
        if (mode === 'circular') {
          // Default diameter: 16 + 2 * (7px item padding + 3px ring).
          const diameter = 36;
          const centerX = 27 + index * 48;
          const centerY = 42;
          const progress = ready ? 1 : 1 - row.ms / row.total;
          context.lineWidth = 3;
          context.strokeStyle = '#2a2a2a';
          context.beginPath();
          context.arc(centerX, centerY, (diameter - 3) / 2, 0, 2 * Math.PI);
          context.stroke();
          context.strokeStyle = '#36d9f5';
          context.beginPath();
          context.arc(centerX, centerY, (diameter - 3) / 2, -Math.PI / 2, -Math.PI / 2 + progress *
            2 * Math.PI);
          context.stroke();
          item(row, centerX - 8, centerY - 8, false);
          if (!ready) {
            context.fillStyle = 'rgba(95,99,106,0.4)';
            context.beginPath();
            context.moveTo(centerX, centerY);
            context.arc(centerX, centerY, 15, -Math.PI / 2 + progress * Math.PI * 2, Math.PI * 1.5);
            context.closePath();
            context.fill();
          }
          text(label, centerX, 64, ready ? READY : WAITING, 'center');
        } else {
          const y = 22 + index * 20;
          item(row, 8, y, !ready);
          if (mode === 'full') text(row.label, 30, y + 4, row.color);
          text(label, mode === 'full' ? width - 10 : 30, y + 4,
            ready ? READY : WAITING, mode === 'full' ? 'right' : 'left');
        }
      });
      context.restore();
    }

    host.querySelectorAll('[data-mode]').forEach(button => {
      button.addEventListener('click', () => {
        mode = button.dataset.mode;
        host.querySelectorAll('[data-mode]').forEach(control => {
          control.setAttribute('aria-pressed', String(control === button));
        });
        draw();
      });
    });
    const pause = host.querySelector('[data-pause]');
    const syncPause = () => {
      pause.textContent = paused ? 'Play' : 'Pause';
      pause.setAttribute('aria-label', paused ? 'Play cooldown demonstration' :
        'Pause cooldown demonstration');
    };
    pause.addEventListener('click', () => {
      paused = !paused;
      lastTime = 0;
      syncPause();
    });
    host.querySelector('[data-replay]').addEventListener('click', () => {
      elapsed = 0;
      lastTime = 0;
      draw();
    });
    reducedMotion.addEventListener('change', event => {
      if (event.matches) paused = true;
      syncPause();
    });
    document.fonts?.load('9px NexusSmallCaps').then(draw);
    new ResizeObserver(draw).observe(canvas);
    new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting;
      lastTime = 0;
    }).observe(host);

    function tick(time) {
      if (!host.isConnected) return;
      if (visible && !document.hidden && !paused) {
        if (lastTime) elapsed += Math.min(time - lastTime, 100);
        draw();
      }
      lastTime = time;
      window.requestAnimationFrame(tick);
    }
    host.id ||= `nexus-cooldowns-${hostIndex}`;
    syncPause();
    draw();
    window.requestAnimationFrame(tick);
  });
})();
