// Service worker só desta página de teste: guarda os arquivos para abrir sem internet.
const C='teste-analise-v2';
const ARQ=['./','./index.html',
 './mediapipe/pose.js','./mediapipe/pose_solution_packed_assets_loader.js','./mediapipe/pose_solution_packed_assets.data',
 './mediapipe/pose_solution_simd_wasm_bin.js','./mediapipe/pose_solution_simd_wasm_bin.wasm',
 './mediapipe/pose_solution_wasm_bin.js','./mediapipe/pose_solution_wasm_bin.wasm',
 './mediapipe/pose_web.binarypb','./mediapipe/pose_landmark_lite.tflite','./mediapipe/pose_landmark_full.tflite'];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(C).then(c=>Promise.all(ARQ.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(c=>c||fetch(r).then(res=>{
    if(res&&res.status===200&&res.type==='basic'){const cl=res.clone();caches.open(C).then(ca=>ca.put(r,cl));}
    return res;
  }).catch(()=>caches.match('./index.html'))));
});
