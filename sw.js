// Daftar file penting yang akan disimpan oleh asisten
const CACHE_FILES = [
  'harian.html'
];
const CACHE_NAME = 'tugas-harian-v1';

// Perintah untuk asisten: "Saat aplikasi diinstal, simpan semua file penting ini"
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(CACHE_FILES);
    })
  );
});

// Perintah untuk asisten: "Jika aplikasi butuh file, coba cari di simpanan dulu. Kalau tidak ada, baru ambil dari internet."
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});