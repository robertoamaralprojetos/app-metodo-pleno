// Service worker só da página analise-teste.html: guarda os arquivos dela para abrir sem internet.
// Não mexe em nenhuma outra página do site (landing page etc.).
const C='analise-teste-v1';
const ARQ=['analise-teste.html','pose.js','pose_solution_packed_assets_loader.js','pose_solution_packed_assets.data',
 'pose_solution_simd_wasm_bin.js','pose_solution_simd_wasm_bin.wasm','pose_solution_wasm_bin.js','pose_solution_wasm_bin.wasm',
 'pose_web.binarypb','pose_landmark_lite.tflite','pose_landmark_full.tflite'];
function meu(url){const p=new URL(url).pathname;return ARQ.some(a=>p.endsWith('/'+a));}
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(C).then(c=>Promise.all(ARQ.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||!meu(r.url))return;   // qualquer outra página: segue normal pela internet
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(c=>c||fetch(r).then(res=>{
    if(res&&res.status===200&&res.type==='basic'){const cl=res.clone();caches.open(C).then(ca=>ca.put(r,cl));}
    return res;
  })));
});
