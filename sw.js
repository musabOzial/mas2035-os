// صفحة تثبيت فقط: لا بيانات ولا تخزين. وجود الملف يكفي لبعض المتصفحات القديمة.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",()=>{});
