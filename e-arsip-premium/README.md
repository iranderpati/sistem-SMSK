# E-Arsip Premium

Fondasi aplikasi pengelolaan surat masuk, surat keluar, serta arsip dokumen digital yang aman, tertata, dan mudah ditelusuri.

## Prasyarat
- Node.js 20.9 atau lebih baru
- npm 10+
- Docker Desktop / Docker Engine dengan Docker Compose

## Instalasi
Dari direktori proyek:

```bash
cd e-arsip-premium
npm install
cp .env.example .env
```

Sebelum lingkungan non-lokal, ganti semua kredensial contoh dan isi `NEXTAUTH_SECRET` dengan rahasia acak minimal 32 karakter. `UPLOAD_DIR` menunjuk ke penyimpanan privat di luar `public`; jangan sajikan berkas unggahan sebagai aset publik.

## Menjalankan PostgreSQL

```bash
docker compose up -d postgres
```

Tunggu sampai healthcheck PostgreSQL berstatus sehat.

## Migrasi dan data contoh

```bash
npm run db:migrate
npm run db:seed
```

Seed membuat akun pengembangan berdasarkan variabel `SEED_*` di `.env` (default: `admin@earsip.local` / `Admin123!`, `staf@earsip.local` / `Staf123!`, `pimpinan@earsip.local` / `Pimpinan123!`). Password disimpan sebagai bcrypt hash. Ganti password dan jangan gunakan kredensial ini di lingkungan bersama/produksi.

## Menjalankan aplikasi

```bash
npm run dev
```

Buka http://localhost:3000. Prisma Studio dapat dijalankan dengan `npm run db:studio`.

## Perintah npm
- `npm run dev` — server pengembangan Next.js
- `npm run build` — generate Prisma Client dan build produksi
- `npm run lint` — pemeriksaan ESLint
- `npm run db:migrate` — buat/terapkan migrasi pengembangan Prisma
- `npm run db:seed` — isi data awal
- `npm run db:studio` — antarmuka database Prisma

## Status tahap
Tahap 1 hanya menyiapkan scaffold, komponen dasar, skema data, dan data pengembangan. Autentikasi, dashboard, CRUD, tanda tangan, dan penanganan upload belum diimplementasikan.
