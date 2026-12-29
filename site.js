const $ = id => document.getElementById(id);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fit = c => {
  const d = Math.min(devicePixelRatio || 1, 2), w = c.clientWidth, h = c.clientHeight;
  if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); }
  const g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); return [g, w, h];
};
const actor = (g, x, y, size, draw) => { g.save(); g.translate(x, y); g.scale(size, size); draw(); g.restore(); };

// ---------- Light mode (sun) and dark mode (moon). The game follows the same switch. ----------
let light = document.documentElement.classList.contains('light');
{
  const b = $('theme'), game = document.querySelector('.play'), tell = () => { try { game.contentWindow.setDay?.(light); } catch {} };
  const apply = on => {
    light = on; document.documentElement.classList.toggle('light', on); b.setAttribute('aria-checked', on);
    document.querySelector('meta[name=theme-color]').content = on ? '#ffd057' : '#0a1738';
    tell(); dispatchEvent(new Event('theme'));
  };
  b.onclick = () => { apply(!light); try { localStorage.setItem('site-theme', light ? 'light' : 'dark'); } catch {} };
  addEventListener('storage', e => { if (e.key === 'site-theme') apply(e.newValue === 'light'); });
  game.addEventListener('load', tell); b.setAttribute('aria-checked', light);
}

// ---------- "I'm an Engineer / a Powerlifter / a Corgi Dad" ----------
{
  const w = $('word'), words = ['an Engineer', 'a Powerlifter', 'a Corgi Dad']; let i = 0;
  setInterval(() => { if (document.hidden) return; w.textContent = words[i = (i + 1) % words.length]; if (!calm) w.animate?.([{ opacity: 0, transform: 'translateY(.45em)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'ease-out' }); }, 2000);
}

// ---------- Shared pieces: starry sky and road ----------
const hash = n => { const s = Math.sin(n * 127.1) * 43758.5; return s - Math.floor(s); };
function drawStars(g, w, h, t) {
  g.fillStyle = '#fff1d6';
  for (let i = 0, n = Math.min(420, w * h / 6500); i < n; i++) { g.globalAlpha = (.3 + .6 * hash(i * 3)) * (calm ? 1 : .7 + .3 * Math.sin(t * (1 + hash(i * 4)) + i)); const z = 1 + hash(i * 9) * 1.9; g.fillRect(hash(i) * w, hash(i * 5) * h, z, z); }
  g.globalAlpha = 1;
}
function drawRoad(g, w, top, tall, shift) {
  g.fillStyle = light ? '#6a4a50' : '#2a3042'; g.fillRect(0, top, w, tall);
  g.fillStyle = light ? '#ffe9b0' : '#8b93a8'; g.fillRect(0, top, w, 4); g.fillRect(0, top + tall - 4, w, 4);
  g.fillStyle = '#fff1d6'; const gap = 150, y = top + tall * .56; for (let x = -gap; x < w + gap; x += gap) g.fillRect(x - shift % gap, y, 78, 7);
}
{
  const c = $('stars'); let last = -1;
  const paint = ms => { if (ms - last > 90 || last < 0) { last = ms; const [g, w, h] = fit(c); g.clearRect(0, 0, w, h); if (!light) drawStars(g, w, h, ms / 1000); } if (!calm) requestAnimationFrame(paint); };
  for (const n of ['resize', 'theme']) addEventListener(n, () => { last = -1; if (calm) paint(0); });
  requestAnimationFrame(paint);
}

// ---------- Menu: highlight the section being read ----------
{
  const links = [...document.querySelectorAll('nav a:not(.corner)')], spots = links.map(a => document.querySelector(a.hash));
  const mark = () => { let at = -1; spots.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * .4) at = i; }); links.forEach((a, i) => i === at ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); };
  addEventListener('scroll', mark, { passive: true }); mark();
}

// ---------- Hero: Nimbus chases Runaway under the moon. Click or tap the scene to make Runaway jump. ----------
{
  const c = $('scene');
  let jumpAt = -9, visible = true;
  const hop = (t, from) => { const a = t - from; return a > 0 && a < .75 ? 4 * a / .75 * (1 - a / .75) : 0; };
  function draw(ms) {
    if (visible && !document.documentElement.classList.contains('loading') || !draw.done) {
      draw.done = true;
      const [g, w, h] = fit(c), t = ms / 1000, road = Math.max(84, h * .14), floor = h - road * .62, s = Math.max(1.25, Math.min(Math.max(2.5, h / 340), w / 520));
      g.clearRect(0, 0, w, h);
      const r = Math.max(110, Math.min(w * .19, h * .34)), mx = w > 760 ? w * .77 : w * .72, my = w > 760 ? h * .44 : h * .66;
      if (light) {
        g.fillStyle = 'rgba(255, 248, 214, .3)'; g.beginPath(); g.arc(mx, my, r * 1.34, 0, 7); g.fill(); g.fillStyle = '#fff3b8';
        for (let i = 0; i < 14; i++) { g.save(); g.translate(mx, my); g.rotate((calm ? 0 : t * .12) + i * Math.PI / 7); g.beginPath(); g.moveTo(r * 1.1, -r * .13); g.lineTo(r * 1.45, 0); g.lineTo(r * 1.1, r * .13); g.fill(); g.restore(); }
        g.beginPath(); g.arc(mx, my, r, 0, 7); g.fill(); g.fillStyle = '#ffe066'; g.beginPath(); g.arc(mx, my, r * .84, 0, 7); g.fill();
      } else {
      g.fillStyle = '#16336b'; g.beginPath(); g.arc(mx, my, r * 1.28, 0, 7); g.fill();
      g.fillStyle = '#fff1d6'; g.beginPath(); g.arc(mx, my, r, 0, 7); g.fill();
      g.fillStyle = '#ead7b4'; for (const [a, b, q] of [[-.35, -.25, .18], [.32, .28, .24], [.25, -.5, .1], [-.2, .5, .12]]) { g.beginPath(); g.arc(mx + a * r, my + b * r, q * r, 0, 7); g.fill(); }
      }
      const off = calm ? 0 : t * 10, back = h - road;
      for (let i = Math.floor(off / 130) - 1; i < (off + w) / 130 + 1; i++) { const bh = 30 + hash(i + 40) * h * .11, x = i * 130 - off; g.fillStyle = light ? '#b23a38' : '#102654'; g.fillRect(x, back - bh, 104, bh + 1); g.fillStyle = '#ffd98a'; g.globalAlpha = .7; for (let k = 0; k < 6; k++) if (hash(i * 7 + k) > .66) g.fillRect(x + 16 + k % 3 * 30, back - bh + 12 + (k / 3 | 0) * 24, 9, 11); g.globalAlpha = 1; }
      drawRoad(g, w, back, road, calm ? 0 : t * 330);
      const run = calm ? 1.7 : t * 15, x = w > 760 ? w * .77 : w * .7, up = hop(t, jumpAt), up2 = hop(t, jumpAt + .35);
      Crew.tick(calm ? 0 : t, up2 > 0 ? 1 : 0);
      actor(g, x - 100 * s, floor + 1 - up2 * 75 * s, s, () => Crew.nimbus(g, run * 1.3, up2 > 0));
      actor(g, x + 26 * s, floor + 1 - up * 90 * s, s, () => Crew.runaway(g, { run, air: up ? (t - jumpAt < .37 ? -1 : 1) : 0 }));
    }
    if (!calm) requestAnimationFrame(draw);
  }
  c.parentElement.addEventListener('pointerdown', e => { if (!e.target.closest('a, button')) { const t = performance.now() / 1000; if (t - jumpAt > .8) jumpAt = t; } });
  new IntersectionObserver(e => visible = e.at(-1).isIntersecting).observe(c);
  if (calm) for (const n of ['resize', 'theme']) addEventListener(n, () => { visible = true; draw(0); });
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
    g.globalCompositeOperation = 'source-over'; if (light) { const k = g.createLinearGradient(0, 0, 0, h); k.addColorStop(0, '#ffd057'); k.addColorStop(.5, '#ff9f45'); k.addColorStop(1, '#f2694a'); g.fillStyle = k; } else g.fillStyle = '#0a1738';
    g.fillRect(0, 0, w, h);
    if (!light) drawStars(g, w, h, now); drawRoad(g, w, floor - h * .06, h * .15, 0); g.fillStyle = light ? '#33101c' : '#fff1d6';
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
      ring(e * far * 1.25, '#8ccdf5'); ring(e * far * 1.18 - far * .08, '#fff1d6'); ring(e * far * 1.12 - far * .16, light ? '#f2694a' : '#2f66a6');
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

// ---------- AURA photos: the arrows scroll the row ----------
{
  const strip = document.querySelector('.strip'), go = d => strip.scrollBy({ left: d * strip.clientWidth * .7, behavior: calm ? 'auto' : 'smooth' });
  const ends = () => { $('back').disabled = strip.scrollLeft < 8; $('more').disabled = strip.scrollLeft > strip.scrollWidth - strip.clientWidth - 8; };
  $('back').onclick = () => go(-1); $('more').onclick = () => go(1);
  strip.addEventListener('scroll', ends, { passive: true }); addEventListener('resize', ends); addEventListener('load', ends); ends();
}

// ---------- Runaway Raccoon leaderboard: top 20 in a pop-up ----------
{
  const box = $('scores'), list = $('scoreslist'), note = $('scoresnote'), head = $('scoreshead');
  const mine = () => { try { return (JSON.parse(localStorage.getItem('runaway-raccoon'))?.board || []).filter(e => typeof e?.name === 'string' && Number.isFinite(e.score)); } catch { return []; } };
  const fill = (rows, title, text) => {
    head.textContent = title; note.textContent = text; note.hidden = !text;
    list.replaceChildren(...rows.slice(0, 20).map((row, i) => {
      const li = document.createElement('li');
      for (const [tag, t] of [['b', i + 1], ['span', row.name], ['strong', row.score.toLocaleString('en-US')]]) { const e = document.createElement(tag); e.textContent = t; li.append(e); }
      return li;
    }));
    list.scrollTop = 0;
  };
  $('scoresbtn').onclick = async () => {
    box.showModal();
    if (!window.RunawayScores) return fill(mine(), 'Top scores on this device', mine().length ? 'The world leaderboard is coming soon.' : 'The world leaderboard is coming soon. Play a run to set the first score here!');
    fill([], 'Top 20 in the world', 'Loading scores…');
    try { const rows = await RunawayScores.top(20); fill(rows, 'Top 20 in the world', rows.length ? '' : 'No scores yet. Be the first!'); }
    catch { fill(mine(), 'Top scores on this device', "The world leaderboard can't be reached right now. Check your internet and try again."); }
  };
  $('scoresclose').onclick = () => box.close();
  box.onclick = e => { if (e.target === box) box.close(); };
}

// ---------- The video needs internet; everything else is saved for offline ----------
$('playvideo').onclick = async () => {
  try { await fetch('https://www.youtube-nocookie.com/favicon.ico', { mode: 'no-cors', cache: 'no-store', signal: AbortSignal.timeout?.(5000) }); }
  catch { $('novideo').hidden = false; return; }
  const f = document.createElement('iframe');
  Object.assign(f, { src: 'https://www.youtube-nocookie.com/embed/_KXPqMFTtrc?autoplay=1', title: 'Video: ECE 319K Pokémon Battle Simulation', allow: 'autoplay; accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen', referrerPolicy: 'strict-origin-when-cross-origin' });
  document.querySelector('.tube').replaceChildren(f); f.focus();
};
if ('serviceWorker' in navigator && window === top) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
  navigator.serviceWorker.ready.then(() => {
    $('offline').textContent = 'Saved on this device, so you can play with no internet.';
    $('saved').textContent = 'This website is saved on your device. It opens with no wifi or service.';
    navigator.storage?.persist?.().catch(() => {}); // ask the browser not to clear it
  });
}
