# 🎵 ONE 'O ONES Official Store - Fullstack Web (Bab 10: REST API + PostgreSQL + Prisma ORM)

Aplikasi web fullstack katalog merchandise & diskografi musik artis **ONE 'O ONES** yang dikembangkan secara berkelanjutan dari frontend **React 19 + Vite** hingga backend **NestJS REST API** yang terhubung secara permanen ke basis data **PostgreSQL** menggunakan **Prisma ORM**.

- **Nama Proyek:** ONE 'O ONES Official Store (Katalog Merchandise & Diskografi Artis)
- **Entitas Data Utama:** `Product` (tabel PostgreSQL: `products`)
- **Stack Backend:** NestJS 11 + TypeScript + Prisma ORM 6 + PostgreSQL 19 (`http://localhost:3000`)
- **Stack Frontend:** React 19 + Vite 8 + Heroicons (`http://localhost:5173`)
- **Repository GitHub:** [https://github.com/HafizhArqa/FullStack_WEB](https://github.com/HafizhArqa/FullStack_WEB)

---

## 📌 Pemenuhan Ketentuan Tugas (Bab 10)

| No | Instruksi Tugas | Implementasi | Status |
|---|---|---|---|
| 1 | **Server PostgreSQL lokal & basis data** | PostgreSQL 19 lokal aktif di `localhost:5432`, basis data `one_o_ones_db` berhasil dibuat. | ✅ Selesai |
| 2 | **Model Prisma (`schema.prisma`)** | Model `Product` (`@@map("products")`) dengan field `id`, `name`, `category`, `price`, `stock`, `editionBadge`, `description`, `icon`, `themeColor`, `createdAt`, `updatedAt`. | ✅ Selesai |
| 3 | **Migrasi awal (`npx prisma migrate dev`)** | Migrasi awal (`prisma/migrations/*_init`) berhasil dijalankan dan membentuk tabel `products` serta `_prisma_migrations`. | ✅ Selesai |
| 4 | **`PrismaService` terhubung ke Service** | `PrismaService` (`src/prisma/prisma.service.ts`) sebagai `@Global()` provider diinjeksi ke `ProductsService` menggantikan array memori, controller tetap bersih memanggil service. | ✅ Selesai |
| 5 | **CRUD permanen (tahan restart)** | Operasi `POST`, `GET`, `PATCH`/`PUT`, dan `DELETE` berjalan lewat Prisma Client; data tetap tersimpan setelah server NestJS di-restart. | ✅ Selesai |
| 6 | **(Opsional) Endpoint query lanjutan** | Filter `where` (`GET /products?category=&search=&minPrice=&maxPrice=&lowStock=true`) dan statistik katalog (`GET /products/stats` memakai `count`, `aggregate`, `groupBy`). | ✅ Selesai |

---

## 📁 Struktur Proyek

```text
Fullstack_WEB/
├── one-o-ones-api/                  # Backend NestJS + Prisma ORM + PostgreSQL
│   ├── prisma/
│   │   ├── migrations/              # Riwayat migrasi SQL Prisma
│   │   ├── schema.prisma            # Definisi datasource & model Product
│   │   └── seed.ts                  # Data awal 7 merchandise ONE 'O ONES
│   ├── src/
│   │   ├── prisma/
│   │   │   ├── prisma.module.ts     # Global PrismaModule
│   │   │   └── prisma.service.ts    # Provider PrismaClient lifecycle
│   │   ├── products/
│   │   │   ├── dto/                 # Validasi DTO (create, update, query)
│   │   │   ├── products.controller.ts
│   │   │   ├── products.module.ts
│   │   │   └── products.service.ts  # CRUD + query where + stats via Prisma
│   │   ├── app.controller.ts
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── .env.example                 # Template konfigurasi DATABASE_URL
│   └── package.json
├── one-o-ones-store/                # Frontend React 19 + Vite (Desktop & Mobile)
│   ├── src/
│   │   ├── components/              # Navbar, StatsSummary, ProductForm, ProductList, ProductCard, Footer
│   │   ├── services/productApi.js   # Integrasi fetch ke REST API NestJS
│   │   ├── App.jsx
│   │   └── App.css
│   └── package.json
├── docs/
│   └── screenshots/                 # Folder penyimpanan bukti screenshot Bab 10
└── README.md
```

---

## 🌐 Daftar Endpoint REST API (`http://localhost:3000`)

| Method | Endpoint | Deskripsi |
|---|---|---|
| `GET` | `/` | Informasi ringkas REST API & daftar endpoint |
| `GET` | `/products` | Ambil seluruh produk + filter `where` (`?category=Vinyl&search=Astral&lowStock=true&minPrice=20&maxPrice=50`) |
| `GET` | `/products/stats` | Statistik katalog dengan Prisma `count`, `aggregate`, dan `groupBy` |
| `GET` | `/products/:id` | Ambil detail 1 produk berdasarkan ID |
| `POST` | `/products` | Tambah produk baru ke PostgreSQL |
| `PATCH` / `PUT` | `/products/:id` | Perbarui sebagian/seluruh data produk |
| `DELETE` | `/products/:id` | Hapus produk dari PostgreSQL |

---

## 🚀 Cara Menjalankan Proyek

### Prasyarat
- Node.js (v20+) & npm
- PostgreSQL lokal aktif di port `5432` dengan database `one_o_ones_db`

### 1. Jalankan Backend (`one-o-ones-api`)
Buka terminal pertama:
```bash
cd one-o-ones-api
npm install
# Jika belum ada file .env, salin dari .env.example lalu isi password PostgreSQL Anda
npx prisma migrate dev
npm run prisma:seed
npm run start:dev
```
Backend aktif di `http://localhost:3000`.  
Opsional — buka Prisma Studio di terminal terpisah untuk melihat isi tabel secara visual:
```bash
cd one-o-ones-api
npx prisma studio
```

### 2. Jalankan Frontend (`one-o-ones-store`)
Buka terminal kedua:
```bash
cd one-o-ones-store
npm install
npm run dev
```
Frontend aktif di `http://localhost:5173` dan otomatis terhubung ke backend `http://localhost:3000`.

---

## 📸 Dokumentasi Screenshot (`docs/screenshots/`)

Simpan seluruh screenshot pada folder `docs/screenshots/` dengan nama file berikut agar otomatis tampil di README ini:

1. **Setup PostgreSQL & Database `one_o_ones_db`**  
   ![Setup PostgreSQL dan Database](docs/screenshots/01-postgresql-database.png)
2. **Skema Model Prisma (`schema.prisma`) & Migrasi Awal (`npx prisma migrate dev`)**  
   ![Migrasi Prisma](docs/screenshots/02-prisma-migrate.png)
3. **Verifikasi Tabel `products` di PostgreSQL / Prisma Studio**  
   ![Tabel PostgreSQL dan Prisma Studio](docs/screenshots/03-tabel-database-prisma-studio.png)
4. **Pengujian CRUD (CREATE, READ, UPDATE, DELETE) & Persistensi Setelah Restart Server**  
   ![Uji CRUD dan Restart Server](docs/screenshots/04-crud-dan-persistensi.png)
5. **Pengujian Endpoint Query Lanjutan (`GET /products?category=...` & `GET /products/stats`)**  
   ![Endpoint Filter dan Statistik](docs/screenshots/05-query-lanjutan-stats.png)
6. **Tampilan Aplikasi Fullstack - Desktop**  
   ![Tampilan Desktop](docs/screenshots/06-tampilan-desktop.png)
7. **Tampilan Aplikasi Fullstack - Mobile**  
   ![Tampilan Mobile](docs/screenshots/07-tampilan-mobile.png)
