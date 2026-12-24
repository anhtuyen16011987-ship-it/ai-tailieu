// Ưu tiên mạng, mất mạng thì dùng bản đã lưu (chỉ lưu file app, không lưu ảnh)
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.location.origin))return;
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open('kh-v1').then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)));
});
