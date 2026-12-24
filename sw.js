// Saves the whole site and the game on the visitor's device so it works with no internet.
// Uses the newest version when online, and the saved copy when offline or when the connection is very slow.
const PREFIX = 'pavan-site-';
const CACHE = PREFIX + '01acbe68';
const FILES = [
  './',
  'index.html',
  'manifest.webmanifest',
  'aura-poster.pdf',
  'Pavan-Patel-Resume.pdf',
  'stylesheet.css?v=3c86885a',
  'site.js?v=36407253',
  'characters.js?v=9b33a87b',
  'chatbot.js?v=510c2bd2',
  'fonts/lilita-one.woff2',
  'fonts/nunito.woff2',
  'images/app-icon-180.png',
  'images/app-icon-192.png',
  'images/app-icon-512.png',
  'images/aura-poster-small.webp',
  'images/aura-poster.webp',
  'images/capstone-second-place.webp',
  'images/capstone-team.webp',
  'images/glasses-pavan.webp',
  'images/glasses-teammate-1.webp',
  'images/glasses-teammate-2.webp',
  'images/movie-forrest-gump.webp',
  'images/movie-guardians-of-the-galaxy-3.webp',
  'images/movie-inception.webp',
  'images/movie-joker.webp',
  'images/movie-logan.webp',
  'images/movie-ready-player-one.webp',
  'images/movie-spider-man-2.webp',
  'images/movie-the-blind-side.webp',
  'images/movie-the-great-gatsby.webp',
  'images/movie-the-karate-kid.webp',
  'images/nimbus-1-small.webp',
  'images/nimbus-1.webp',
  'images/nimbus-2-small.webp',
  'images/nimbus-2.webp',
  'images/nimbus-3-small.webp',
  'images/nimbus-3.webp',
  'images/nimbus-4-small.webp',
  'images/nimbus-4.webp',
  'images/nimbus-5-small.webp',
  'images/nimbus-5.webp',
  'images/nimbus-website.webp',
  'images/pavan-and-jessie.webp',
  'images/peninsula-barbell.webp',
  'images/pokemon-video.webp',
  'images/resume.webp',
  'images/site-icon.png',
  'runaway-raccoon/',
  'runaway-raccoon/index.html',
  'runaway-raccoon/config.js?v=8b20598e',
  'runaway-raccoon/leaderboard.js?v=78568dfe',
  'runaway-raccoon/manifest.webmanifest',
  'runaway-raccoon/icon-180.png',
  'runaway-raccoon/icon-192.png',
  'runaway-raccoon/icon-512.png',
  'runaway-raccoon/config.js',
  'runaway-raccoon/leaderboard.js',
];
self.addEventListener('install', e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  const fresh = fetch(e.request, { cache: 'no-cache' }).then(r => {
    if (r.status === 200) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {}); }
    return r;
  });
  e.waitUntil(fresh.catch(() => {}));
  e.respondWith((async () => {
    const saved = await (await caches.open(CACHE)).match(e.request, { ignoreSearch: true });
    if (!saved) return fresh;
    const slow = new Promise(done => setTimeout(() => done(saved), 3000));
    return Promise.race([fresh.catch(() => saved), slow]);
  })());
});
