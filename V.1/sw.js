self.addEventListener('install', (e) => {
  console.log('Service Worker yüklendi.');
});

// Boş bırakılmamıştır. PWA uygulama yükleme standardı (Chromium PC/Mobil) için fetch dinleyicisi eklenmiştir.
self.addEventListener('fetch', (e) => {
  // PWA kurulum sihirbazının çalışması için fetch event kontrolü şarttır.
});