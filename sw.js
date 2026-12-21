// The Road to Olympus: offline copy for the web app. The build writes a new BUILD id each time,
// so a new version replaces the old copy. Opening the game asks the web first (4 seconds at most),
// then falls back to the copy on the phone, so it plays with no signal.
const CACHE = 'olympus-07d09b57fb';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png'];
// The pictures live in packs/ (20 Dec). Each pack's name carries a mark of its contents, so a pack that has not changed keeps its
// name and is never fetched twice: an update brings only the small page and the packs that really changed. They are kept in their
// own store, which outlives updates; packs the new page no longer asks for are cleared.
const PACKS = ["packs/menu.caf69f49.js","packs/figures.ff1ff566.js","packs/figures2.72603551.js","packs/items.341f3bb1.js","packs/worn-icons.288be372.js","packs/worn-hero.260530f2.js","packs/fx.62713e9a.js","packs/chapters.57591afd.js","packs/storypics-A1.e4ab68e8.js","packs/storypics-A2.226156fc.js","packs/storypics-A3.e6334b94.js","packs/storypics-B.8aca2387.js","packs/storypics-C.e8d7517a.js","packs/storypics-D.da65bc21.js","packs/storypics-E.7ee9ee23.js","packs/bg-godforge.ff29895b.js","packs/bg-acropolis.80804823.js","packs/bg-agora.dd10c9ed.js","packs/bg-battle.ab38521f.js","packs/bg-asphodel.a94d5184.js","packs/bg-caucasus.f6d25d5e.js","packs/bg-chaos.ff414d6f.js","packs/bg-crete.03829499.js","packs/bg-cross.a0ebc41b.js","packs/bg-cave.3420a90a.js","packs/bg-delos.a56918fb.js","packs/bg-epid.afe54c16.js","packs/bg-etna.494ead25.js","packs/bg-loom.449b598e.js","packs/bg-fateshall.0ed48eed.js","packs/bg-forge.30522108.js","packs/bg-forgeroom.91a52718.js","packs/bg-glade.c4c15bc5.js","packs/bg-gorgon.2ab8a60a.js","packs/bg-hades.2af9ae05.js","packs/bg-heraion.49955b6d.js","packs/bg-garden.771cf757.js","packs/bg-knossos.475d6ca5.js","packs/bg-laby.f7bda8be.js","packs/bg-lerna.656cf403.js","packs/bg-lib.1137343f.js","packs/bg-desert.0c356bcc.js","packs/bg-marsh.e2205422.js","packs/bg-temple.1d491f64.js","packs/bg-othrys.05a45854.js","packs/bg-palace.d96006a9.js","packs/bg-phlegra.611280de.js","packs/bg-punish.cccd9bb6.js","packs/bg-seriphos.ee95192d.js","packs/bg-shades.8e123611.js","packs/bg-shore.970bca9a.js","packs/bg-slopes.832014b8.js","packs/bg-sparta.193ebfca.js","packs/bg-strait.c76d121e.js","packs/bg-styx.fa7fe152.js","packs/bg-summit.6d86fe82.js","packs/bg-sea.6c93cd81.js","packs/bg-tart.abd35961.js","packs/bg-thebes.cab2e5c7.js","packs/bg-throne.b06c07aa.js","packs/bg-vault.121bec2f.js","packs/bg-vines.1c8b9b72.js","packs/bg-wingates.61afd60d.js","packs/bg-wood.0a838987.js","packs/bg-hesper.77b14f5b.js","packs/bg-b2_26.3b8246f8.js","packs/bg-b2_27.28248cb0.js","packs/bg-b2_28.783c05c6.js","packs/bg-b2_29.7e43e3d0.js","packs/bg-b2_30.20cb7a5d.js","packs/bg-b2_31.d5f01e19.js","packs/bg-b2_32.f808d895.js","packs/bg-b2_33.88bac63e.js","packs/bg-b2_34.c9710b41.js","packs/bg-b2_35.a9547aa0.js","packs/bg-b2_36.8105a913.js","packs/bg-b2_37.99428e10.js","packs/bg-b2_38.ed849ea8.js","packs/bg-b2_39.294a661f.js","packs/bg-b2_40.72f18b18.js","packs/bg-b2_41.2ee84ee2.js","packs/bg-b2_42.f49233d3.js","packs/bg-b2_43.a9da2911.js","packs/bg-b2_44.641ae0a6.js","packs/bg-b2_45.f55bcf1f.js","packs/bg-b2_46.c9b8a8f7.js","packs/bg-b2_47.ef772629.js","packs/bg-b2_48.485f211a.js","packs/bg-b2_49.e83e07c7.js","packs/bg-b2_50.d47ba6b3.js"], PSTORE = 'olympus-packs';
const isPack = url => /\/packs\/[^/]+\.js$/.test(new URL(url).pathname);
self.addEventListener('install', e => {
  // 4.0.2: the new copy is always asked of the web itself, never of the browser's own short-lived store (which could hand a new version yesterday's page)
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('olympus-') && k !== CACHE && k !== PSTORE).map(k => caches.delete(k))))
    .then(() => caches.open(PSTORE)).then(c => c.keys().then(reqs => Promise.all(reqs.filter(r => !(Array.isArray(PACKS) && PACKS.some(p => r.url.endsWith('/' + p)))).map(r => c.delete(r)))))
    .then(() => self.clients.claim()));
});
const timeout = (p, ms) => new Promise((res, rej) => { const t = setTimeout(() => rej(new Error('slow')), ms); p.then(v => { clearTimeout(t); res(v); }, e => { clearTimeout(t); rej(e); }); });
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  if (req.mode === 'navigate') {
    e.respondWith(timeout(fetch(req, { cache: 'no-cache' }), 4000).then(res => {
      if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put('./index.html', copy)); }
      return res;
    }).catch(() => caches.match('./index.html', { ignoreSearch: true }).then(r => r || caches.match('./'))));
    return;
  }
  if (isPack(req.url)) {   // a pack: the copy on the phone if there is one, else the web, and keep what arrives
    e.respondWith(caches.open(PSTORE).then(c => c.match(req).then(r => r || fetch(req).then(res => { if (res && res.ok) c.put(req, res.clone()); return res; }))));
    return;
  }
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(r => r || fetch(req)));
});
