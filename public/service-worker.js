// 旧バージョン（Create React App 版）で登録されたサービスワーカーを解除するためのスクリプト。
// 古いキャッシュが残ったブラウザでも最新のアプリが表示されるよう、
// キャッシュを削除して自身の登録を解除し、開いているページを再読み込みする。
self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.map((key) => caches.delete(key)));
      await self.registration.unregister();
      const clients = await self.clients.matchAll({ type: "window" });
      clients.forEach((client) => client.navigate(client.url));
    })()
  );
});
