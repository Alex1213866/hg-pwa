// 圣杯信号 PWA · 零缓存直连放行 Service Worker（永不锁死旧信号，彻底避坑安卓白屏）
self.addEventListener("install", function () {
  self.skipWaiting();
});

self.addEventListener("activate", function (event) {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", function () {
  // 纯直连放行，让浏览器始终请求最新信号页面与静态资源
  return;
});
