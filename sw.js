// The Road to Olympus: the copy of the game kept on the phone (web app). Rewritten 23 Dec for offline play.
// RULES
// 1 The game always opens from the phone, never from the web, so it opens at once with a weak signal or none.
// 2 A new version comes in beside the old one. It takes over only when ALL its files are on the phone, so no version is ever half there.
//   (If the old version was not whole either, the new one takes over straight away.) It never goes back to an older version.
// 3 Old files are cleared only when nobody still plays the version they belong to.
// The page does the downloading (screens/offline.js), because a phone may stop this worker at any time.
// Stores: olympus-<build> = one version's page, icons and list of packs; olympus-packs = every pack; olympus-state = which version opens.
const BUILD = 'b2eef2412a', PACKS = {"packs/menu.90f35aa8.bin":1724176,"packs/items.8a8d126a.bin":2993192,"packs/hero-base.a8a9f9c4.bin":43558,"packs/fig-c1.e1fcc143.bin":503170,"packs/hero-C.e7b765d5.bin":517731,"packs/icons-C.3f80ed2b.bin":364815,"packs/fx.62713e9a.bin":944053,"packs/chapters-crete.7c4fb124.bin":123683,"packs/hero-B.74b2b674.bin":547815,"packs/icons-B.b2b0e5c8.bin":372643,"packs/omens.89f3321d.bin":325177,"packs/items2.3c7425e7.bin":965505,"packs/hero-S.d546974e.bin":645242,"packs/icons-S.1a494d9a.bin":405559,"packs/worn-items.71f1266f.bin":454628,"packs/held-items.30487f75.bin":257648,"packs/named-gear.2d1be27f.bin":300061,"packs/fig-c2.e869e82c.bin":1286891,"packs/chapters-sea.49338481.bin":109279,"packs/hero-G.b65a6316.bin":724561,"packs/icons-G.3ff46bdc.bin":433015,"packs/fig-c3.d7b23f72.bin":438195,"packs/chapters-underworld.1f3d642b.bin":81124,"packs/fig-c4.98a9e660.bin":1090630,"packs/chapters-titans.02899461.bin":84640,"packs/fig-c5.a1c8e1f5.bin":965085,"packs/chapters-olympus.addcf861.bin":131517,"packs/hero-M.711532da.bin":656641,"packs/icons-M.abe834bb.bin":403697,"packs/hero-D.77705cac.bin":708751,"packs/icons-D.a7c75b34.bin":432343,"packs/hero-god.740c07dc.bin":32217,"packs/fig-c6.99393a03.bin":842108,"packs/fig-c7.4faaa392.bin":1031375,"packs/fig-c8.8ffdf872.bin":1858421,"packs/fig-c9.b6068166.bin":888350,"packs/fig-c10.e4bfc7be.bin":583164,"packs/fig-e1.1fe56a9b.bin":132972,"packs/fig-e2.35ed25f1.bin":272928,"packs/fig-e3.8ceaaeb6.bin":380753,"packs/fig-e4.f95f47ed.bin":203809,"packs/fig-e5.dc97b17d.bin":483820,"packs/fig-e6.1eece924.bin":765013,"packs/fig-e7.8b41df03.bin":795263,"packs/fig-e8.d2bb46d7.bin":577633,"packs/fig-e9.e5a8a881.bin":503186,"packs/fig-e10.ed586510.bin":506259,"packs/fig-r23.24a3fa2a.bin":255946,"packs/fig-giants.431738aa.bin":111246,"packs/fig-mf1.7a33731f.bin":32434,"packs/fig-mf2.9b7bfd74.bin":36119,"packs/fig-mf3.235a124a.bin":33498,"packs/fig-mf4.ccc26972.bin":75275,"packs/fig-mf5.4ff6f432.bin":65333,"packs/fig-mf6.2b6b7abd.bin":153462,"packs/fig-mf7.2128d23a.bin":211315,"packs/fig-mf8.567d04ff.bin":175323,"packs/bg-b1_05d.6c83f665.bin":209429,"packs/bg-b1_05c.3762d400.bin":227675,"packs/bg-nemesiscourt.595dc953.bin":181508,"packs/bg-hall.40e35764.bin":263910,"packs/bg-godforge.9c46b53d.bin":265303,"packs/bg-acropolis.e4e5f175.bin":153897,"packs/bg-agora.dd10c9ed.bin":223859,"packs/bg-battle.622d0e44.bin":122538,"packs/bg-asphodel.a94d5184.bin":126041,"packs/bg-caucasus.01822c6d.bin":158210,"packs/bg-chaos.64ff514d.bin":153624,"packs/bg-crete.895fd899.bin":166313,"packs/bg-cross.1d93c466.bin":134136,"packs/bg-cave.d7d0d4ee.bin":148649,"packs/bg-delos.d2a5177e.bin":143597,"packs/bg-epid.afe54c16.bin":145579,"packs/bg-etna.f498ba3f.bin":114959,"packs/bg-loom.de78c788.bin":133934,"packs/bg-fateshall.5f2c8e9e.bin":125965,"packs/bg-forge.24c5e95e.bin":153438,"packs/bg-forgeroom.d73087cf.bin":144968,"packs/bg-glade.5de27e11.bin":165836,"packs/bg-gorgon.2ab8a60a.bin":156117,"packs/bg-hades.44cf6b3e.bin":123062,"packs/bg-heraion.4dd4f0a7.bin":141871,"packs/bg-garden.2229b961.bin":178918,"packs/bg-knossos.475d6ca5.bin":140753,"packs/bg-laby.c559fb58.bin":151471,"packs/bg-lerna.656cf403.bin":134519,"packs/bg-lib.ffbcdd84.bin":180212,"packs/bg-desert.0c356bcc.bin":78448,"packs/bg-marsh.9bb9b3d9.bin":150387,"packs/bg-temple.847fde17.bin":155525,"packs/bg-othrys.0cc966c1.bin":153964,"packs/bg-palace.9302db58.bin":206203,"packs/bg-phlegra.d63c5215.bin":116188,"packs/bg-punish.8e5f12d2.bin":127460,"packs/bg-seriphos.ee95192d.bin":179551,"packs/bg-shades.de8104ef.bin":112812,"packs/bg-shore.970bca9a.bin":56738,"packs/bg-slopes.1ea9e81c.bin":156734,"packs/bg-sparta.193ebfca.bin":140567,"packs/bg-strait.9111a522.bin":144634,"packs/bg-styx.9df6716a.bin":82006,"packs/bg-summit.15ef6ef9.bin":135982,"packs/bg-sea.fabb8362.bin":180304,"packs/bg-tart.9e892abc.bin":105460,"packs/bg-thebes.cab2e5c7.bin":152711,"packs/bg-throne.3f930a83.bin":116327,"packs/bg-vault.c8ab4e59.bin":199474,"packs/bg-vines.556fed9c.bin":178675,"packs/bg-wingates.a8287526.bin":204832,"packs/bg-wood.3515fc6a.bin":205285,"packs/bg-hesper.69ebdf48.bin":147832,"packs/bg-b2_26.40d2fdee.bin":140721,"packs/bg-b2_27.32b7703a.bin":164518,"packs/bg-b2_28.4920ab19.bin":149769,"packs/bg-b2_29.e657bea5.bin":145458,"packs/bg-b2_30.51843e7d.bin":160266,"packs/bg-b2_31.a76feb11.bin":106340,"packs/bg-b2_32.b65ebdd6.bin":107559,"packs/bg-b2_33.88bac63e.bin":117155,"packs/bg-b2_34.1865d395.bin":72364,"packs/bg-b2_35.5f9cbb12.bin":125808,"packs/bg-b2_36.defeb0e1.bin":132286,"packs/bg-b2_37.55b7a264.bin":134709,"packs/bg-b2_38.ec25a8b8.bin":166081,"packs/bg-b2_39.61174235.bin":134143,"packs/bg-b2_40.1ca171ae.bin":182745,"packs/bg-b2_41.16d1e072.bin":112324,"packs/bg-b2_42.0efa911b.bin":118491,"packs/bg-b2_43.d5871770.bin":132832,"packs/bg-b2_44.40833624.bin":102276,"packs/bg-b2_45.039c9063.bin":111550,"packs/bg-b2_46.2e4cb97b.bin":132461,"packs/bg-b2_47.5e8f9adb.bin":133899,"packs/bg-b2_48.40d4005e.bin":86679,"packs/bg-b2_49.bb5094b0.bin":49211,"packs/bg-b2_50.7a266c7d.bin":108085,"packs/bg-b1_01.f59cc520.bin":136213,"packs/bg-b1_02.2b77af99.bin":148011,"packs/bg-b1_03.77b3851a.bin":150757,"packs/bg-b1_04.8cbd712a.bin":136475,"packs/bg-b1_05a.706f0bed.bin":139179,"packs/bg-b1_05b.2958e812.bin":110143,"packs/bg-b1_06.20aef55c.bin":156197,"packs/bg-b1_07.d9c631a0.bin":165623,"packs/bg-b1_08.d090cf98.bin":171861,"packs/bg-b1_09.dfd5115c.bin":146515,"packs/bg-b1_10.ee066cea.bin":145167,"packs/bg-b1_11.dd84e4d2.bin":109997,"packs/bg-b1_12.85f601cd.bin":84461,"packs/bg-b1_13.db1dfad9.bin":101583,"packs/bg-b1_14.3cca48da.bin":107315,"packs/bg-b1_15.4e4d29ec.bin":92240,"packs/bg-b1_16.2110400d.bin":84983,"packs/bg-b1_17.843c6584.bin":147593,"packs/bg-b1_18.2634692f.bin":141601,"packs/bg-b1_19.4665c6f1.bin":150501,"packs/bg-b1_20.0a111a4c.bin":103826,"packs/bg-b1_21.6fafe4c1.bin":134693,"packs/bg-b1_22.e4a7116d.bin":140453,"packs/bg-b1_23.b3e979b1.bin":182842,"packs/bg-b1_24.d1e61a05.bin":125677,"packs/bg-b1_25.818a7d18.bin":183236,"packs/godart.fe755cad.bin":841509,"packs/chapters-beyond.21ad174b.bin":81240,"packs/chapters-loom.3bafef4d.bin":101620,"packs/chapters-undone.5a541131.bin":84678,"packs/chapters-storm.81af8019.bin":106275,"packs/chapters-giants.7b03287e.bin":95153,"packs/chapters-mended.8b28bbf5.bin":136324,"packs/elfx-fire.80ca8954.bin":697277,"packs/elfx-poison.ab318c48.bin":678085,"packs/elfx-lightning.6f7d18a9.bin":1002012,"packs/elfx-frost.57ba0c5c.bin":906805,"packs/storypics-A1.392615a4.bin":182324,"packs/storypics-A2.30c6200d.bin":186478,"packs/storypics-A3.8522ce6d.bin":159147,"packs/storypics-B.8aca2387.bin":138997,"packs/storypics-C.8504af8d.bin":135139,"packs/storypics-D.ab6026e8.bin":130165,"packs/storypics-E.163d3a4f.bin":164769,"packs/storypics-M.5836ef07.bin":127587,"packs/storypics-SH.a05e1b61.bin":92777,"packs/storypics-CO.be0bff5e.bin":173125,"packs/storypics-CH.8dfa2696.bin":110924,"packs/storypics-CR.83059564.bin":186636,"packs/storypics-ER.e5bb7ef3.bin":113567,"packs/storypics-AT.a18f4813.bin":154753,"packs/storypics-AR.60ae93d5.bin":139179,"packs/storypics-CF.d9785f3c.bin":176467,"packs/storypics-FD.81aedd30.bin":122883,"packs/storypics-AP.99292a73.bin":119422,"packs/storypics-HY.b6573e57.bin":101623,"packs/storypics-LO.fd9d3a4a.bin":160492,"packs/storypics-TE.18897a86.bin":154432,"packs/storypics-ON.85aacf16.bin":97502,"packs/storypics-AF.a4e8de48.bin":157751,"packs/storypics-MF.aa423e17.bin":124352,"packs/storypics-EF.ca3b3797.bin":143423,"packs/storypics-SF.92d14944.bin":111729,"packs/storypics-HF.cb7a4d44.bin":105181,"packs/storypics-LF.6c28798d.bin":153754,"packs/storypics-RF.1495c660.bin":134389,"packs/storypics-TF.31be5208.bin":117986,"packs/snd-fx.0eaf75ca.bin":1785736,"packs/snd-home.345c757c.bin":38517,"packs/snd-bass.70458f80.bin":551456,"packs/snd-base.368a6972.bin":790850,"packs/snd-harp.586b965f.bin":323598,"packs/snd-cello.70818da1.bin":266865,"packs/snd-reeds.403f2c8a.bin":166327,"packs/snd-drum.e5f05bb8.bin":451888,"packs/snd-brass.daa8237a.bin":345690,"packs/snd-c4.a65de6de.bin":80649,"packs/snd-c10.7d8a7da2.bin":342883,"packs/snd-vibB.d6c07d75.bin":88250,"packs/snd-recA.80027a4f.bin":51227,"packs/snd-charp.056173fb.bin":248769,"packs/snd-viola.be722f55.bin":264689,"packs/snd-horn.abc77cf8.bin":40449,"packs/snd-trumpet.a4eea3ac.bin":144003,"packs/snd-organ.efc52d4a.bin":204080,"packs/snd-c5.c822bcc9.bin":122957,"packs/snd-bowps.b06c385a.bin":129823,"packs/snd-c7.c26d86a8.bin":198632,"packs/snd-recT.dcb8e6ff.bin":41332,"packs/snd-endless.7e77f37c.bin":121630,"packs/snd-c2.90821187.bin":359471,"packs/snd-c9.f35e62a9.bin":252553,"packs/snd-c3.70978fe3.bin":360432,"packs/snd-c6.f3e509de.bin":254946,"packs/snd-c1.228c3944.bin":209690,"packs/snd-strum.9df1ca3a.bin":103955,"packs/snd-c8.ac49eb0d.bin":241607,"packs/snd-defeat.ee1b0058.bin":1827,"packs/snd-victory.ca200f81.bin":10982,"packs/snd-foe.087b1269.bin":1609390};   // PACKS: { 'packs/<name>': its size in bytes }
const SHELL = b => 'olympus-' + b, PSTORE = 'olympus-packs', STATE = 'olympus-state';
const FILES = ['./manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png'];
const nameOf = url => 'packs/' + new URL(url).pathname.split('/packs/')[1];
const isPack = url => /\/packs\/[^/]+\.(js|bin)$/.test(new URL(url).pathname);

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    // asked of the web itself, never of the browser's own short-lived store. The web host can hand out the new sw.js a moment before the new page:
    // a page without this build's mark is refused, and the phone tries again the next time it looks.
    const res = await fetch(new Request('./index.html', { cache: 'reload' })); if (!res.ok) throw new Error('page');
    const text = await res.text(); if (!text.includes("WEB_ID = '" + BUILD + "'")) throw new Error('the page and sw.js are not the same version');
    const c = await caches.open(SHELL(BUILD));
    await c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })));
    await c.put('./packs.json', new Response(JSON.stringify(PACKS), { headers: { 'content-type': 'application/json' } }));
    await c.put('./index.html', new Response(text, { headers: { 'content-type': 'text/html; charset=utf-8' } }));
    self.skipWaiting();
  })());
});

const getLive = async () => { const r = await (await caches.open(STATE)).match('./live'); return r ? r.text() : null; };
const setLive = async b => (await caches.open(STATE)).put('./live', new Response(b));
const listOf = async b => { if (b === BUILD) return PACKS; if (!b || !await caches.has(SHELL(b))) return null; const r = await (await caches.open(SHELL(b))).match('./packs.json'); return r ? r.json() : null; };
const keptNow = async () => new Set((await (await caches.open(PSTORE)).keys()).map(r => nameOf(r.url)));
const whole = async (b, kept) => { const l = await listOf(b); return !!l && !!await (await caches.open(SHELL(b))).match('./index.html') && Object.keys(l).every(p => kept.has(p)); };
// which version opens (rule 2)
async function choose() {
  const live = await getLive(); if (live === BUILD) return live;
  if (live) { const kept = await keptNow(); if (!await whole(BUILD, kept) && await whole(live, kept)) return live; }
  await setLive(BUILD); return BUILD;
}
// rule 3
async function tidy() {
  if ((await self.clients.matchAll({ type: 'window', includeUncontrolled: true })).length > 1) return;
  const live = await getLive(), stay = new Set([SHELL(BUILD), SHELL(live), PSTORE, STATE]), packs = Object.assign({}, await listOf(live), PACKS);
  const all = await caches.keys(); if (self.registration.installing || self.registration.waiting) return;   // a newer version is moving in: its files are not ours to clear
  for (const k of all) if (k.startsWith('olympus-') && !stay.has(k)) await caches.delete(k);
  const c = await caches.open(PSTORE); for (const r of await c.keys()) if (!(nameOf(r.url) in packs)) await c.delete(r);
}
self.addEventListener('activate', e => { e.waitUntil((async () => { if (!await getLive()) await setLive(BUILD); await self.clients.claim(); })()); });

self.addEventListener('message', e => {
  if (e.data && e.data.olympus === 'now') { e.waitUntil(self.skipWaiting()); return; }   // the page asks again when a browser left this version waiting
  const port = e.ports && e.ports[0], ask = e.data && e.data.olympus; if (!port || !ask) return;
  e.waitUntil((async () => {
    try {
      if (ask === 'next') port.postMessage({ build: BUILD, packs: PACKS });
      else if (ask === 'switch') port.postMessage({ live: await choose() });
      else if (ask === 'tidy') { await tidy(); port.postMessage({ ok: 1 }); }
    } catch (err) { port.postMessage({ err: String(err) }); }
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin || req.headers.get('x-keep')) return;   // x-keep: the page is fetching this for the store itself
  if (req.mode === 'navigate') {
    if (!/\/(index\.html)?$/.test(url.pathname)) return;
    e.respondWith((async () => {
      try { const r = await (await caches.open(SHELL(await choose()))).match('./index.html'); if (r) return r; } catch (err) { /* the store cannot be read: the web, then */ }
      return fetch(req);
    })());
    return;
  }
  if (isPack(req.url)) {   // a pack: the copy on the phone if there is one, else the web, and a whole one is kept
    e.respondWith((async () => {
      const c = await caches.open(PSTORE), hit = await c.match(req, { ignoreSearch: true }); if (hit) return hit;
      const res = await fetch(req);
      if (res.ok && nameOf(req.url) in PACKS) { const copy = res.clone(); e.waitUntil(copy.arrayBuffer().then(b => { if (b.byteLength === PACKS[nameOf(req.url)]) return c.put(req.url, new Response(b)); }).catch(() => { /* cut off, or a full phone: the picture still shows */ })); }
      return res;
    })());
    return;
  }
  e.respondWith((async () => (await caches.match(req, { ignoreSearch: true })) || fetch(req))());
});
