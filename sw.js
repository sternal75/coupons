// Shows the notifications of the app (server/hamoadon). It keeps nothing and changes no page.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("push",e=>{let d={};try{d=e.data.json()}catch{}
  e.waitUntil(self.registration.showNotification(d.title||"המועדון",{body:d.body||"",dir:"rtl",lang:"he",icon:"icon-192.png",tag:"news"}))});
self.addEventListener("notificationclick",e=>{e.notification.close();
  e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(l=>l[0]?l[0].focus():self.clients.openWindow("./")))});
