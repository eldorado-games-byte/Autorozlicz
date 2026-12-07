/* AutoRozlicz PRO — service worker (praca bez internetu).
   Zmień numer wersji poniżej, gdy chcesz wymusić odświeżenie zapisanych plików. */
const VERSION = "ar-v34-1";
const CORE = [
  "./", "./index.html", "./manifest.webmanifest",
  "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png",
  "./tile-grey.png", "./tile-green.png", "./tile-blue.png", "./tile-bluepink.png",
  "./gotowka.JPG", "./prezent.JPG",
  "./m-teddy2go.jpg",
  "./m-luckystar.jpg",
  "./m-pinkdate.jpg",
  "./m-cymbergaj.jpg",
  "./m-zbijak.jpg",
  "./m-spinwin.jpg",
  "./m-giftwheel.jpg",
  "./m-supershop.jpg",
  "./m-skycarnival.jpg",
  "./m-cutepary.jpg",
  "./m-fancytoyland.jpg",
  "./m-happymoment.jpg",
  "./m-winnertime.jpg",
  "./m-hellokitty.jpg",
  "./m-treasure.jpg",
  "./m-lapaduza.jpg",
  "./m-lucky7.jpg",
  "./m-bokser.jpg",
  "./m-bujak.jpg",
  "./m-buldozer.jpg"
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(VERSION).then(c => Promise.all(CORE.map(u => c.add(u).catch(() => null)))).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())
  );
});

function rangeFromCache(req, res) {
  const h = req.headers.get("range");
  if (!h) return res;
  return res.arrayBuffer().then(buf => {
    const m = /bytes=(\d*)-(\d*)/.exec(h) || [];
    let start = m[1] ? parseInt(m[1], 10) : 0;
    let end = m[2] ? parseInt(m[2], 10) : buf.byteLength - 1;
    if (end >= buf.byteLength) end = buf.byteLength - 1;
    return new Response(buf.slice(start, end + 1), {
      status: 206,
      headers: {
        "Content-Type": res.headers.get("Content-Type") || "video/mp4",
        "Content-Range": "bytes " + start + "-" + end + "/" + buf.byteLength,
        "Content-Length": String(end - start + 1)
      }
    });
  });
}

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  // Filmy: z pamięci, jeśli były już oglądane; inaczej z sieci + zapis w tle.
  if (/\.mp4$/i.test(url.pathname)) {
    e.respondWith((async () => {
      const cache = await caches.open(VERSION);
      const hit = await cache.match(url.pathname, { ignoreSearch: true });
      if (hit) return rangeFromCache(req, hit);
      try {
        const net = await fetch(req);
        e.waitUntil(fetch(url.pathname).then(r => { if (r.ok) return cache.put(url.pathname, r); }).catch(() => null));
        return net;
      } catch (err) {
        return new Response("", { status: 504 });
      }
    })());
    return;
  }

  // Strona: najpierw sieć (świeża wersja), bez internetu — zapisana kopia.
  if (req.mode === "navigate" || url.pathname.endsWith("/index.html") || url.pathname.endsWith("/")) {
    e.respondWith((async () => {
      const cache = await caches.open(VERSION);
      try {
        const net = await fetch(req, { cache: "no-store" });
        if (net.ok) { cache.put("./index.html", net.clone()); }
        return net;
      } catch (err) {
        return (await cache.match("./index.html")) || (await cache.match("./")) || Response.error();
      }
    })());
    return;
  }

  // Reszta (obrazy, ikony): z pamięci, a w tle odświeżenie.
  e.respondWith((async () => {
    const cache = await caches.open(VERSION);
    const hit = await cache.match(req, { ignoreSearch: true });
    const refresh = fetch(req).then(r => { if (r.ok) cache.put(req, r.clone()); return r; }).catch(() => null);
    if (hit) { e.waitUntil(refresh); return hit; }
    return (await refresh) || Response.error();
  })());
});
