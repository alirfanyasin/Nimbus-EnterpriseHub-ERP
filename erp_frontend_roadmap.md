# Panduan Langkah-Demi-Langkah Pembangunan Frontend EnterpriseHub ERP

Berikut adalah panduan runtut dan sistematis bagi Anda untuk membangun dashboard dan modul-modul frontend ERP berdasarkan [PRD.md](PRD.md).

---

## 🛠️ Persiapan Awal & Struktur Folder

Sebelum mulai menulis kode per modul, pastikan struktur folder Next.js 15 Anda tertata rapi agar pengembangan skala besar (enterprise) tidak membingungkan:

```text
src/app/
├── (auth)/
│   ├── login/page.tsx
│   └── register/page.tsx
├── (dashboard)/
│   ├── layout.tsx             # Menggunakan Sidebar & Navbar
│   ├── dashboard/page.tsx     # Menu Dashboard Utama
│   ├── hrm/
│   │   ├── employees/page.tsx
│   │   └── payroll/page.tsx
│   ├── inventory/
│   ├── sales/
│   ├── purchasing/
│   ├── finance/
│   └── system/
```

---

## 🚀 Langkah 1: Setup Routing & Page Placeholders
Buat folder dan file halaman kosong (`page.tsx`) untuk setiap link yang ada di sidebar.
- **Tujuan**: Memastikan ketika sidebar diklik, aplikasi tidak menghasilkan error 404 melainkan mengarah ke halaman kosong yang siap diisi.
- **Tip**: Gunakan dynamic layout di Next.js (`(dashboard)/layout.tsx`) agar header/navbar dan sidebar Anda otomatis ter-render di setiap halaman modul.

---

## 🔐 Langkah 2: Authentication & Session Management (Module 1)
Implementasikan alur login sebelum masuk ke dashboard:
1. **API Integration**: Integrasikan endpoint login Laravel Sanctum menggunakan **Axios** / **TanStack Query**.
2. **State Store**: Buat store global dengan **Zustand** untuk menyimpan token JWT, profil user yang sedang login, dan hak akses (role & permissions).
3. **Middleware**: Gunakan Next.js Middleware untuk memproteksi path `/dashboard` agar user yang belum login ter-redirect kembali ke `/login`.

---

## 📊 Langkah 3: Desain Dashboard Utama (Module 15)
Buat halaman visualisasi data pertamamu di `app/(dashboard)/dashboard/page.tsx`:
1. **Stat Cards**: Gunakan Grid Layout untuk menampilkan metrik ringkas (Total Revenue, Total Sales, Low Stock Alert, Active Employees).
2. **Grafik**: Integrasikan pustaka chart seperti **Recharts** atau **Chart.js** untuk menampilkan grafik interaktif:
   - Line/Area Chart untuk statistik finansial/revenue.
   - Bar Chart untuk perbandingan penjualan bulanan.

---

## 👤 Langkah 4: Implementasi Modul Master Data (Phase 1)
Mulailah dari data dasar yang menjadi dependensi modul lain:
1. **Modul User & Access Management (Module 2)**: Halaman CRUD pengguna, manajemen role, dan permission.
2. **Modul Employee Management (Module 4)**: List karyawan, form tambah karyawan, status kontrak.
3. **Modul Product & Inventory (Module 10 & 11)**: Manajemen produk, kategori, stok barang, dan gudang.

### 💡 Pola Standar Halaman CRUD:
Untuk setiap halaman CRUD master data di atas, ikuti pola ini:
- **Tabel Data**: Gunakan **Shadcn UI Table** dengan integrasi **server-side pagination** dan filtering.
- **Form**: Gunakan **React Hook Form** + **Zod** untuk validasi input form (misalnya validasi format email, nomor telepon, input wajib).
- **Mutations**: Gunakan `useMutation` dari **TanStack Query** untuk proses Create, Update, dan Delete data ke backend API.

---

## 💼 Langkah 5: Transaksi Pembelian & Penjualan (Phase 2)
Setelah master data selesai, bangun modul transaksi:
1. **Sales & Customer (Module 9 & 13)**: Halaman pembuatan Quotation, Sales Order, dan Invoice.
2. **Purchasing & Supplier (Module 8 & 12)**: Halaman Purchase Request, Purchase Order, dan Goods Receipt dari supplier.
- *Kunci Utama*: Implementasikan form dinamis (dynamic fields) untuk baris produk (items list) di dalam form pembuatan Order.

---

## 💵 Langkah 6: Modul Keuangan & Penggajian (Phase 3)
1. **Payroll (Module 7)**: Halaman pembuatan slip gaji karyawan otomatis berdasarkan komponen gaji.
2. **Finance (Module 14)**: Buku besar (General Ledger), pencatatan jurnal manual, dan laporan Cash Flow.

---

## ⚙️ Langkah 7: Audit Log & Pengaturan Sistem (Phase 4)
1. **Audit Logs (Module 17)**: Halaman riwayat perubahan data untuk memantau aktivitas pengguna.
2. **Optimasi**: Tambahkan sistem in-app notification menggunakan **WebSockets** (Laravel Echo / Pusher) jika membutuhkan notifikasi realtime.
