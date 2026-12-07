(() => {
  'use strict';
  const art = new URL('../previews/emotes-wheel.png', document.currentScript.src).href;
  const names = ['Wave', 'Dance', 'Clap', 'Bow', 'Salute', 'Laugh', 'Hooray', 'Facepalm'];
  document.querySelectorAll('[data-nexus-emotes]').forEach(host => {
    host.classList.add('nexus-emotes-preview');
    host.innerHTML = `<div class="nexus-emotes-wheel" aria-label="Emotes radial wheel preview"><img src="${art}" alt="Nexus eight-slot emote wheel with still emote illustrations">${names.map((name, i) => {
      const angle = i * Math.PI / 4 - Math.PI / 2;
      return `<button type="button" class="nexus-emote-slot" style="left:${50 + 28 * Math.cos(angle)}%;top:${50 + 28 * Math.sin(angle)}%" data-emote="${i}" aria-label="${i + 1}: ${name}" aria-pressed="false"><span>${name}</span></button>`;
    }).join('')}<button type="button" class="nexus-emote-center" aria-label="Clear selected emote">Select an<br>Emote</button></div><p class="nexus-emote-status" role="status" aria-live="polite">Choose a slot or use keys 1–8 while the wheel is focused.</p><p class="muted small">Selection preview · Still illustrations only. In-game animations are not included or played on this website.</p>`;
    const center = host.querySelector('.nexus-emote-center');
    const status = host.querySelector('.nexus-emote-status');
    const slots = [...host.querySelectorAll('[data-emote]')];

    function select(index) {
      slots.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
      center.textContent = index === null ? 'Select an Emote' : 'Clear selection';
      status.textContent = index === null ? 'Selection cleared.' : `${names[index]} selected in the website preview.`;
    }
    slots.forEach((button, index) => button.addEventListener('click', () => select(index)));
    center.addEventListener('click', () => select(null));
    host.addEventListener('keydown', event => {
      if (/^[1-8]$/.test(event.key)) {
        event.preventDefault();
        select(Number(event.key) - 1);
      }
      if (event.key === 'Escape') select(null);
    });
  });
})();
