const CACHE_NAME = "social-app-v1";

const urlsToCache = [

"/",

"/index.html",

"/manifest.json"

];


self.addEventListener(

"install",

(event)=>{

event.waitUntil(

caches.open(
CACHE_NAME
)

.then(cache=>{

return cache.addAll(
urlsToCache
)

})

)

self.skipWaiting()

}

);


self.addEventListener(

"activate",

(event)=>{

event.waitUntil(

caches.keys()

.then(keys=>{

return Promise.all(

keys.map(key=>{

if(

key!==CACHE_NAME

){

return caches.delete(
key
)

}

})

)

})

)

self.clients.claim()

}

);


self.addEventListener(

"fetch",

(event)=>{

event.respondWith(

caches.match(
event.request
)

.then(response=>{

if(response){

return response

}

return fetch(
event.request
)

})

)

}

);


self.addEventListener(

"push",

(event)=>{

const data=

event.data
? event.data.json()
: {

title:"Notification",

body:"New update"

}

event.waitUntil(

self.registration
.showNotification(

data.title,

{

body:data.body,

icon:"/icons/icon-192.svg",

badge:"/icons/icon-192.svg"

}

)

)

}

);


self.addEventListener(

"notificationclick",

(event)=>{

event.notification.close()

event.waitUntil(

clients.openWindow("/")

)

}

);