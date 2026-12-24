const $ = id => document.getElementById(id);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fit = c => {
  const d = Math.min(devicePixelRatio || 1, 2), w = c.clientWidth, h = c.clientHeight;
  if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); }
  const g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); return [g, w, h];
};
const actor = (g, x, y, size, draw) => { g.save(); g.translate(x, y); g.scale(size, size); draw(); g.restore(); };

// ---------- Hero: Nimbus chases Runaway under the moon. Click or tap the scene to make Runaway jump. ----------
{
  const c = $('scene'), hash = n => { const s = Math.sin(n * 127.1) * 43758.5; return s - Math.floor(s); };
  let jumpAt = -9, visible = true;
  const hop = (t, from) => { const a = t - from; return a > 0 && a < .75 ? 4 * a / .75 * (1 - a / .75) : 0; };
  function draw(ms) {
    if (visible && !document.documentElement.classList.contains('loading') || !draw.done) {
      draw.done = true;
      const [g, w, h] = fit(c), t = ms / 1000, floor = h - Math.max(56, h * .1), s = Math.max(1.25, Math.min(2.5, w / 520));
      g.clearRect(0, 0, w, h);
      g.fillStyle = '#fff1d6';
      for (let i = 0; i < 90; i++) { g.globalAlpha = .35 + .5 * hash(i * 3) * (calm ? 1 : .7 + .3 * Math.sin(t * 2 + i)); const z = 1 + hash(i * 9) * 2; g.fillRect(hash(i) * w, hash(i * 5) * floor * .8, z, z); }
      g.globalAlpha = 1;
      const r = Math.max(110, Math.min(w * .19, h * .34)), mx = w > 760 ? w * .77 : w * .72, my = w > 760 ? h * .44 : h * .66;
      g.fillStyle = '#1b3b7a'; g.beginPath(); g.arc(mx, my, r * 1.28, 0, 7); g.fill();
      g.fillStyle = '#fff1d6'; g.beginPath(); g.arc(mx, my, r, 0, 7); g.fill();
      g.fillStyle = '#ead7b4'; for (const [a, b, q] of [[-.35, -.25, .18], [.32, .28, .24], [.25, -.5, .1], [-.2, .5, .12]]) { g.beginPath(); g.arc(mx + a * r, my + b * r, q * r, 0, 7); g.fill(); }
      g.fillStyle = '#0a1a3d';
      const off = calm ? 0 : t * 14 % 130;
      for (let i = -1; i < w / 130 + 2; i++) { const n = i + (calm ? 0 : Math.floor(t * 14 / 130)), bh = 40 + hash(n + 40) * h * .16, x = i * 130 - off; g.fillStyle = '#0a1a3d'; g.fillRect(x, floor - bh, 104, bh + 4); g.fillStyle = '#ffd98a'; for (let k = 0; k < 6; k++) if (hash(n * 7 + k) > .6) g.fillRect(x + 16 + k % 3 * 30, floor - bh + 14 + (k / 3 | 0) * 26, 10, 13); }
      g.fillStyle = '#ff6f4e'; g.fillRect(0, floor, w, h - floor + 1); g.fillStyle = '#d9532f'; g.fillRect(0, floor, w, 6);
      g.fillStyle = '#e8613f'; const slide = calm ? 0 : t * 260 % 90; for (let x = -90; x < w + 90; x += 90) g.fillRect(x - slide, floor + 24, 48, 7);
      const run = calm ? 1.7 : t * 15, x = w > 760 ? w * .77 : w * .7, up = hop(t, jumpAt), up2 = hop(t, jumpAt + .35);
      Crew.tick(calm ? 0 : t, up2 > 0 ? 1 : 0);
      actor(g, x - 100 * s, floor + 1 - up2 * 75 * s, s, () => Crew.nimbus(g, run * 1.3, up2 > 0));
      actor(g, x + 26 * s, floor + 1 - up * 90 * s, s, () => Crew.runaway(g, { run, air: up ? (t - jumpAt < .37 ? -1 : 1) : 0 }));
    }
    if (!calm) requestAnimationFrame(draw);
  }
  c.parentElement.addEventListener('pointerdown', e => { if (!e.target.closest('a')) { const t = performance.now() / 1000; if (t - jumpAt > .8) jumpAt = t; } });
  new IntersectionObserver(e => visible = e.at(-1).isIntersecting).observe(c);
  if (calm) addEventListener('resize', () => draw(0));
  requestAnimationFrame(draw);
}

// ---------- Loading screen ----------
if (document.documentElement.classList.contains('loading')) {
  const box = $('loader'), c = box.firstElementChild, TEXT = "pavan's website loading", RUN = 2.5, BOOM = .75;
  let start = 0, over = false, bits;
  const finish = () => { if (over) return; over = true; box.remove(); document.documentElement.classList.remove('loading'); document.documentElement.classList.add('ready'); };
  const skip = () => { if (start && performance.now() / 1000 - start < RUN) start = performance.now() / 1000 - RUN; };
  addEventListener('keydown', skip, { once: true }); box.addEventListener('pointerdown', skip);
  setTimeout(finish, 9000);
  function frame(ms) {
    if (over) return;
    const now = ms / 1000; start ||= now;
    const t = now - start, [g, w, h] = fit(c), s = Math.max(1.3, Math.min(2.6, w / 480)), floor = h * .8, mid = w / 2;
    g.globalCompositeOperation = 'source-over'; g.fillStyle = '#ffcf5c'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#1d1420'; g.fillRect(0, floor, w, 6);
    // line 1 types itself, line 2 is three doughnuts
    const size = Math.min(64, w / 11.5); g.font = `${size}px Lilita`; g.textAlign = 'left'; g.textBaseline = 'middle';
    const full = g.measureText(TEXT).width, y = h * (h < 560 ? .2 : .27);
    g.fillText(TEXT.slice(0, Math.floor(t / 1.1 * TEXT.length)), mid - full / 2, y);
    for (let i = 0; i < 3; i++) { const a = t - 1.15 - i * .28; if (a > 0) { const k = Math.min(1, a / .2), pop = k * (1 + .35 * Math.sin(k * Math.PI)); actor(g, mid + (i - 1) * size * 1.05, y + size * 1.35, pop * size / 32, () => Crew.doughnut(g, 0, 0)); } }
    const go = Math.min(t, RUN) / RUN, x = -90 * s + (mid + 90 * s) * go;
    Crew.tick(now, t > 1.5 ? 1 : 0);
    actor(g, x - 115 * s, floor + 1, s, () => Crew.nimbus(g, t * 24, false));
    actor(g, x, floor + 1, s, () => Crew.runaway(g, { run: t * 18, air: 0 }));
    if (t > RUN) { // boom!
      box.style.background = 'none';
      const b = Math.min(1, (t - RUN) / BOOM), e = 1 - (1 - b) ** 3, far = Math.hypot(w, h), cy = floor - 40 * s;
      const ring = (r, col) => { g.beginPath(); g.arc(mid, cy, Math.max(0, r), 0, 7); g.fillStyle = col; g.fill(); };
      ring(e * far * 1.25, '#ff6f4e'); ring(e * far * 1.18 - far * .08, '#fff1d6'); ring(e * far * 1.12 - far * .16, '#8fe3d8');
      g.globalCompositeOperation = 'destination-out'; ring(e * far * 1.3 - far * .28, '#000'); g.globalCompositeOperation = 'source-over';
      bits ||= [...Array(22)].map((_, i) => [i * .286 + Math.random() * .2, .35 + Math.random() * .6]);
      for (const [a, v] of bits) actor(g, mid + Math.cos(a) * v * e * far * .8, cy + Math.sin(a) * v * e * far * .8, s * (1.5 - b), () => Crew.doughnut(g, 0, 0));
      if (b > .25) { document.documentElement.classList.add('ready'); }
      if (b >= 1) return finish();
    }
    requestAnimationFrame(frame);
  }
  document.fonts.load('40px Lilita').finally(() => requestAnimationFrame(frame));
} else document.documentElement.classList.add('ready');

// ---------- Movie cards ----------
document.querySelectorAll('.movie').forEach(card => card.onclick = () =>
  card.setAttribute('aria-pressed', card.getAttribute('aria-pressed') !== 'true'));

// ---------- Photo viewer: arrows move through the photos in the same section ----------
{
  const viewer = $('viewer'), photo = $('photo');
  let set = [], at = 0;
  const show = i => { at = (i + set.length) % set.length; photo.src = set[at].dataset.full; photo.alt = set[at].firstElementChild.alt; };
  document.querySelectorAll('[data-full]').forEach(b => b.onclick = () => {
    set = [...b.closest('section').querySelectorAll('[data-full]')]; show(set.indexOf(b));
    $('prev').hidden = $('next').hidden = set.length < 2; viewer.showModal();
  });
  $('prev').onclick = () => show(at - 1); $('next').onclick = () => show(at + 1); $('close').onclick = () => viewer.close();
  viewer.onclick = e => { if (e.target === viewer) viewer.close(); };
  viewer.onkeydown = e => { if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1); };
}

// ---------- The video needs internet; everything else is saved for offline ----------
if (!navigator.onLine) document.querySelector('.tube').innerHTML = '<p>Connect to the internet to watch the video.</p>';
if ('serviceWorker' in navigator && window === top) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
  navigator.serviceWorker.ready.then(() => $('offline').textContent = 'Saved on this device, so you can play with no internet.');
}
