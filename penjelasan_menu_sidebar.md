# Penjelasan Fungsi Menu Sidebar - EnterpriseHub ERP

Dokumen ini menjelaskan fungsi dari masing-masing menu dan submenu yang ada di sidebar **EnterpriseHub ERP** beserta hubungannya dengan modul yang didefinisikan dalam Product Requirements Document (PRD).

---

## 1. Dashboard (`/dashboard`)

- **Fungsi**: Halaman utama setelah pengguna berhasil masuk ke dalam sistem.
- **Isi/Fitur**:
  - Widget ringkasan statistik (Total Revenue, Sales, Low Stock, Active Employees).
  - Grafik interaktif pendapatan (Revenue Chart) dan penjualan bulanan.
  - Statistik finansial dan inventori terkini secara realtime.

---

## 2. Human Resources (HRM)

Mengelola seluruh administrasi organisasi, struktur perusahaan, karyawan, absensi, hingga penggajian.

- **Company Profile (`/hrm/company`)**
  - _Fungsi_: Mengatur informasi dasar profil hukum perusahaan.
- **Branches (`/hrm/branches`)**
  - _Fungsi_: Mengelola data cabang perusahaan jika memiliki lebih dari satu kantor/toko.
- **Departments (`/hrm/departments`)**
  - _Fungsi_: Mengelola departemen/divisi di dalam perusahaan (misal: HR, Sales, IT).
- **Positions (`/hrm/positions`)**
  - _Fungsi_: Mengelola jabatan karyawan beserta spesifikasi kerjanya.
- **Employees (`/hrm/employees`)**
  - _Fungsi_: Mengelola master data karyawan secara lengkap (CRUD data pribadi, status keaktifan, dokumen kontrak kerja).
- **Attendance (`/hrm/attendance`)**
  - _Fungsi_: Mencatat check-in/check-out karyawan, lembur (overtime), riwayat kehadiran, serta rekap laporan absensi bulanan.
- **Leave Management (`/hrm/leaves`)**
  - _Fungsi_: Mengelola pengajuan cuti/izin karyawan, persetujuan cuti oleh atasan/HRD, dan melacak sisa jatah cuti tahunan.
- **Payroll (`/hrm/payroll`)**
  - _Fungsi_: Mengatur komponen gaji (gaji pokok, tunjangan, potongan), menghasilkan slip gaji bulanan, serta mengekspor slip gaji dalam format PDF.

---

## 3. Inventory

Mengelola siklus hidup produk, pergudangan, hingga pemantauan stok barang.

- **Products (`/inventory/products`)**
  - _Fungsi_: Mengelola katalog produk/barang dagang lengkap dengan barcode dan gambar produk.
- **Categories & Units (`/inventory/categories`)**
  - _Fungsi_: Mengelompokkan barang berdasarkan kategori dan mendefinisikan satuan barang (misal: pcs, box, kg).
- **Warehouses (`/inventory/warehouses`)**
  - _Fungsi_: Mengelola multi-gudang penyimpanan barang fisik.
- **Stock Management (`/inventory/stock`)**
  - _Fungsi_: Memantau kuantitas stok realtime di masing-masing gudang, serta memicu notifikasi peringatan jika stok menipis (Stock Alert).
- **Stock Adjustments (`/inventory/adjustments`)**
  - _Fungsi_: Mencatat penyesuaian stok (karena barang rusak, hilang) serta pemindahan barang antar gudang (Stock Transfer).

---

## 4. Purchasing

Mengelola pengadaan barang dari pihak eksternal/supplier.

- **Suppliers (`/purchasing/suppliers`)**
  - _Fungsi_: Mengelola daftar vendor/supplier lengkap dengan riwayat kerja sama.
- **Purchase Orders (`/purchasing/orders`)**
  - _Fungsi_: Membuat pengajuan pembelian (Purchase Request) internal serta menerbitkan dokumen Purchase Order (PO) resmi ke supplier.
- **Goods Receipts (`/purchasing/receipts`)**
  - _Fungsi_: Mencatat penerimaan barang fisik di gudang berdasarkan Purchase Order yang sudah dikirim.
- **Purchase Invoices (`/purchasing/invoices`)**
  - _Fungsi_: Mencatat tagihan pembayaran yang dikirimkan oleh supplier untuk diselesaikan oleh tim Finance.

---

## 5. Sales

Mengelola penjualan produk ke pelanggan/customer.

- **Customers (`/sales/customers`)**
  - _Fungsi_: Mengelola database pelanggan (CRM) dan melacak riwayat transaksi pelanggan.
- **Quotations (`/sales/quotations`)**
  - _Fungsi_: Membuat surat penawaran harga resmi kepada calon pelanggan.
- **Sales Orders (`/sales/orders`)**
  - _Fungsi_: Membuat dokumen pesanan penjualan (Sales Order) setelah penawaran disetujui.
- **Invoices (`/sales/invoices`)**
  - _Fungsi_: Menerbitkan faktur penagihan pembayaran kepada pelanggan.
- **Payments (`/sales/payments`)**
  - _Fungsi_: Mencatat penerimaan uang pembayaran atas tagihan invoice yang telah terbit.

---

## 6. Finance

Mengelola arus keuangan masuk, keluar, pencatatan akuntansi, dan buku besar.

- **Journal Entries (`/finance/journal`)**
  - _Fungsi_: Melakukan pencatatan transaksi manual (debet & kredit) untuk akuntansi.
- **General Ledger (`/finance/ledger`)**
  - _Fungsi_: Menampilkan buku besar untuk setiap akun perkiraan guna pelaporan keuangan yang akurat.
- **Cash Flow (`/finance/cashflow`)**
  - _Fungsi_: Melacak laporan arus kas masuk dan keluar secara berkala.
- **Income & Expenses (`/finance/transactions`)**
  - _Fungsi_: Mengelola pencatatan pendapatan operasional/non-operasional serta pengeluaran rutin operasional perusahaan.

---

## 7. System Administration

Pengaturan keamanan, hak akses sistem, dan pemantauan aktivitas.

- **Users Management (`/system/users`)**
  - _Fungsi_: Mengelola akun pengguna yang memiliki akses masuk ke sistem ERP.
- **Roles & Permissions (`/system/roles`)**
  - _Fungsi_: Mengatur hak akses berbasis peran (RBAC - Role Based Access Control), membatasi apa yang bisa dilihat dan dilakukan setiap jabatan (misal: staf gudang tidak bisa membuka menu payroll).
- **Audit Logs (`/system/audit-logs`)**
  - _Fungsi_: Memantau riwayat aktivitas pengguna (siapa yang mengubah data, kapan masuk sistem, dan log perubahan data sensitif) untuk keamanan sistem.
