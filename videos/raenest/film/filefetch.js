// file:// pages: Chromium's fetch() refuses local files even with --allow-file-access-from-files, but XHR works.
// Loaders that use fetch (GLTFLoader, HDRLoader) go through this shim for file URLs.
(() => { const _f = window.fetch.bind(window);
  window.fetch = (u, o) => { const url = new URL(u instanceof Request ? u.url : u, location.href); if (url.protocol !== 'file:') return _f(u, o);
    return new Promise((res, rej) => { const x = new XMLHttpRequest(); x.open('GET', url.href); x.responseType = 'arraybuffer';
      x.onload = () => res(new Response(x.response, { status: 200 })); x.onerror = () => rej(new TypeError('file read failed: ' + url.href)); x.send(); }); }; })();
