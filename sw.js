/* Offline cache for the installed app. Bump VERSION on every content update. */
const VERSION = 'chordial-v6';
const FILES = ['./', 'index.html', 'css/app.css', 'js/theory.js', 'js/audio.js', 'js/draw.js', 'js/midi.js', 'js/app.js', 'content/sus4.js', 'content/sus2.js', 'content/add9.js', 'content/major.js', 'content/minor.js', 'content/inversions.js', 'content/dom7.js', 'content/maj7.js', 'content/m7.js', 'content/iiVI.js', 'content/dim.js', 'content/aug.js', 'content/borrowed.js', 'js/glossary.js', 'js/lesson.js', 'js/stage.js', 'js/views.js', 'js/mech.js', 'js/build.js', 'content/weeks-01.js', 'content/weeks-07.js', 'content/weeks-13.js', 'content/weeks-19.js', 'manifest.webmanifest', 'icon.svg', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  // network first so updates arrive; cache as the offline fallback
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request)));
});
