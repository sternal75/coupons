// Shows the notifications of the app (server/hamoadon). It keeps nothing and changes no page.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("push",e=>{let d={};try{d=e.data.json()}catch{}
  e.waitUntil(self.registration.showNotification(d.title||"המועדון",{body:d.body||"",dir:"rtl",lang:"he",icon:"icon-192.png",tag:"news"}))});
self.addEventListener("notificationclick",e=>{e.notification.close();
  // to the saved shops, wherever they are
  e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(async l=>{
    if(!l[0])return self.clients.openWindow("./#saved");
    l[0].postMessage("saved");await l[0].focus()}))});
