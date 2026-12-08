# ONE 'O ONES Store - NestJS REST API + Prisma ORM + PostgreSQL

Backend REST API untuk aplikasi katalog merchandise & musik **ONE 'O ONES Official Store** (Tugas Perkuliahan Bab 10).

## Arsitektur

- **Framework:** NestJS 11 + TypeScript
- **ORM:** Prisma ORM (`prisma/schema.prisma`)
- **Database:** PostgreSQL (`one_o_ones_db`, tabel `products`)
- **Provider:** `PrismaService` (`src/prisma/prisma.service.ts`) terhubung langsung ke `ProductsService`

## Endpoint Utama

| Method | Endpoint | Keterangan |
|---|---|---|
| `GET` | `/` | Informasi API & daftar endpoint |
| `GET` | `/products` | Ambil semua produk (mendukung query `?category=&search=&minPrice=&maxPrice=&lowStock=true`) |
| `GET` | `/products/stats` | Query lanjutan: statistik katalog (`count`, `aggregate`, `groupBy`) |
| `GET` | `/products/:id` | Detail 1 produk berdasarkan ID |
| `POST` | `/products` | Tambah produk baru ke PostgreSQL |
| `PATCH` / `PUT` | `/products/:id` | Perbarui data produk |
| `DELETE` | `/products/:id` | Hapus produk dari PostgreSQL |

## Scripts

- `npm run start:dev` - Menjalankan server NestJS mode development (`http://localhost:3000`)
- `npm run build` - Kompilasi TypeScript ke folder `dist/`
- `npm run prisma:migrate` - Menjalankan `prisma migrate dev`
- `npm run prisma:seed` - Mengisi 7 data produk awal ke PostgreSQL
- `npm run prisma:studio` - Membuka antarmuka visual Prisma Studio

