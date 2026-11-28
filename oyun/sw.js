importScripts('sw-liste.js');
var AD='dw-'+self.SW_SURUM;
self.addEventListener('install',function(e){
  self.skipWaiting();
  e.waitUntil(caches.open(AD).then(function(c){return c.addAll(self.SW_LISTE.map(function(u){return new Request(u,{cache:'reload'});}));}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(a){return a!==AD;}).map(function(a){return caches.delete(a);}));}).then(function(){return self.clients.claim();}));
});
self.addEventListener('fetch',function(e){
  var r=e.request;if(r.method!=='GET')return;
  var u=new URL(r.url);if(u.origin!==location.origin)return;
  var ag=r.mode==='navigate'||/\.(html|js|json)$/.test(u.pathname)||u.pathname.slice(-1)==='/';
  if(ag){
    e.respondWith(fetch(r).then(function(s){if(s&&s.ok){var k=s.clone();caches.open(AD).then(function(c){c.put(r,k);});}return s;}).catch(function(){return caches.match(r,{ignoreSearch:true}).then(function(m){return m||caches.match('./');});}));
  }else{
    e.respondWith(caches.match(r).then(function(m){return m||fetch(r).then(function(s){if(s&&s.ok){var k=s.clone();caches.open(AD).then(function(c){c.put(r,k);});}return s;});}));
  }
});
