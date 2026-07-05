# PT. Trust Holding - Project scaffold

Ini scaffold awal untuk situs PT. Trust Holding dengan integrasi realtime ke media sosial.

Fitur yang ada di commit ini (MVP minimal):
- Backend Express + Socket.IO (server.js)
- Static frontend (public/) dengan halaman utama (bilingual) dan admin demo
- Endpoint webhook generic untuk verifikasi & testing
- Endpoint /api/post untuk mensimulasikan post (write)

Cara menjalankan secara lokal

1. Clone repo & checkout branch:
   git checkout feature/initial-scaffold

2. Install dependencies:
   npm install

3. Buat file .env berdasarkan .env.example jika perlu

4. Jalankan server:
   npm start

5. Buka http://localhost:3000 untuk melihat situs
   Buka http://localhost:3000/admin untuk admin demo

Testing webhook & realtime

- Simulasi posting dari admin: buka /admin dan kirim post (akan muncul di feed realtime)
- Mengirim webhook manual:
  curl -X POST -H "Content-Type: application/json" -d '{"hello": "world"}' http://localhost:3000/webhook/facebook
  -> akan memancarkan event ke client socket

Expose ke publik untuk verifikasi webhook

Untuk menerima webhook dari Facebook/LinkedIn/Instagram Anda perlu URL publik. Anda bisa gunakan layanan gratis seperti:
- localtunnel (https://github.com/localtunnel/localtunnel)
- ngrok (https://ngrok.com) — gratis tier tersedia

Contoh localtunnel:

  npx localtunnel --port 3000 --subdomain pt-trust-demo

Lalu gunakan url https://pt-trust-demo.loca.lt/webhook/facebook sebagai callback di dashboard app platform.

Langkah selanjutnya (direkomendasikan)
- Implementasikan OAuth flow untuk menyimpan token platform secara aman
- Implement adapter untuk setiap platform (Facebook Graph API, Instagram, LinkedIn, X/Twitter API v2, YouTube API, Telegram Bot API)
- Tambahkan database (Postgres) dan penyimpanan credential yang terenkripsi
- Deploy backend ke platform gratis seperti Render/ Railway (atau Vercel serverless + third-party webhook handler)

Catatan keamanan
- Jangan commit kredensial ke Git. Gunakan .env dan secret manager untuk deploy.

