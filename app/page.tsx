"use client";

import React from "react";
import Link from "next/link";
import {
  Bolt,
  Users,
  Package,
  ShoppingCart,
  TrendingUp,
  FileCheck,
  Briefcase,
  Shield,
  Layers,
  ArrowRight,
  ArrowUpRight,
  Globe,
  Star,
  UsersRound,
  Menu,
  X as XIcon,
} from "lucide-react";

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans selection:bg-emerald-500 selection:text-white">
      
      {/* Navigation Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-150/60 px-6 lg:px-12 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center shadow-md shadow-emerald-500/10">
            <Bolt className="w-5.5 h-5.5 text-white" />
          </div>
          <div>
            <span className="font-display font-extrabold text-gray-900 text-lg tracking-tight block">
              Nimbus
            </span>
            <span className="text-[10px] text-emerald-600 font-bold tracking-wider uppercase">
              EnterpriseHub ERP
            </span>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-gray-600">
          <a href="#modules" className="hover:text-emerald-600 transition">Modul Terintegrasi</a>
          <a href="#stats" className="hover:text-emerald-600 transition">Performa</a>
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/login"
            className="btn btn-sm btn-ghost text-gray-600 hover:bg-gray-100 font-semibold px-4 rounded-xl"
          >
            Masuk
          </Link>
          <Link
            href="/register"
            className="btn btn-sm bg-emerald-500 hover:bg-emerald-600 border-none text-white font-semibold px-5 rounded-xl shadow-xs"
          >
            Daftar Gratis
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-gray-500 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition"
        >
          {mobileMenuOpen ? <XIcon className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 top-20 z-40 bg-white border-b border-gray-200 md:hidden flex flex-col p-6 space-y-4 shadow-lg animate-fade-in-down h-fit">
          <a
            href="#modules"
            onClick={() => setMobileMenuOpen(false)}
            className="text-sm font-bold text-gray-600 hover:text-emerald-600 py-2 border-b border-gray-50"
          >
            Modul Terintegrasi
          </a>
          <a
            href="#stats"
            onClick={() => setMobileMenuOpen(false)}
            className="text-sm font-bold text-gray-600 hover:text-emerald-600 py-2 border-b border-gray-50"
          >
            Performa
          </a>
          <div className="flex flex-col gap-2 pt-2">
            <Link
              href="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="btn btn-ghost text-gray-600 justify-center font-bold h-11 rounded-xl w-full border border-gray-200"
            >
              Masuk Workspace
            </Link>
            <Link
              href="/register"
              onClick={() => setMobileMenuOpen(false)}
              className="btn bg-emerald-500 hover:bg-emerald-600 border-none text-white justify-center font-bold h-11 rounded-xl w-full"
            >
              Daftar Gratis
            </Link>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 px-6 lg:px-12 overflow-hidden bg-gradient-to-b from-white via-white to-gray-50/50">
        {/* Soft background glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-emerald-350/5 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          {/* Text Left */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-100">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              Nimbus Cloud ERP v1.0.0
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-display text-gray-900 tracking-tight leading-tight">
              Satu Platform ERP untuk Seluruh <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-teal-600">Efisiensi Bisnis</span> Anda.
            </h1>
            <p className="text-gray-505 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Kelola manajemen karyawan (HRM), keluar-masuk gudang (Inventory), rantai pengadaan (Purchasing), hingga tagihan & kas masuk (Sales) dalam satu ruang kerja digital terintegrasi.
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <Link
                href="/register"
                className="btn btn-emerald bg-emerald-500 hover:bg-emerald-600 border-none text-white font-bold px-8 h-12 rounded-xl gap-2 w-full sm:w-auto shadow-md shadow-emerald-500/10"
              >
                Mulai Uji Coba Gratis
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/login"
                className="btn btn-outline border-gray-300 hover:bg-gray-100 text-gray-700 font-bold px-8 h-12 rounded-xl w-full sm:w-auto"
              >
                Masuk Workspace
              </Link>
            </div>

            {/* Ratings banner */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 pt-8 border-t border-gray-100 mt-8">
              <div className="flex items-center gap-1 text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-500" />
                ))}
                <span className="text-xs text-gray-500 font-semibold ml-2">Rating 4.9/5 dari 200+ Perusahaan</span>
              </div>
            </div>
          </div>

          {/* Interactive Feature Cards Display Right */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md bg-white border border-gray-200/80 rounded-3xl p-6 shadow-2xl relative">
              <div className="flex justify-between items-center pb-4 border-b border-gray-50 mb-4">
                <span className="font-bold text-gray-900 text-sm">Dashboard Overview</span>
                <span className="text-[10px] text-emerald-600 bg-emerald-50 font-bold px-2 py-0.5 rounded">Real-time</span>
              </div>
              
              {/* Stats Card Items */}
              <div className="space-y-3.5">
                <div className="flex justify-between items-center p-3.5 bg-gray-50 rounded-2xl border border-gray-100">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center">
                      <TrendingUp className="w-4 h-4 text-emerald-600" />
                    </div>
                    <div>
                      <span className="text-[10px] text-gray-400 font-semibold block uppercase">Total Omzet</span>
                      <span className="text-sm font-bold text-gray-900">Rp 231,846,000</span>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-emerald-600">+12%</span>
                </div>

                <div className="flex justify-between items-center p-3.5 bg-gray-50 rounded-2xl border border-gray-100">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
                      <Package className="w-4 h-4 text-blue-600" />
                    </div>
                    <div>
                      <span className="text-[10px] text-gray-400 font-semibold block uppercase">Aset Inventori</span>
                      <span className="text-sm font-bold text-gray-900">1.077 Miliar</span>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-gray-400">Stable</span>
                </div>

                <div className="flex justify-between items-center p-3.5 bg-gray-50 rounded-2xl border border-gray-100">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-violet-100 flex items-center justify-center">
                      <Users className="w-4 h-4 text-violet-600" />
                    </div>
                    <div>
                      <span className="text-[10px] text-gray-400 font-semibold block uppercase">Karyawan Aktif</span>
                      <span className="text-sm font-bold text-gray-900">45 Personel</span>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-emerald-600">Active</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modules Section */}
      <section id="modules" className="py-20 lg:py-28 px-6 lg:px-12 bg-white">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <h2 className="text-3xl lg:text-4xl font-extrabold font-display text-gray-900">
              Modul Bisnis Terintegrasi 4-in-1
            </h2>
            <p className="text-gray-500 text-sm sm:text-base leading-relaxed">
              Nimbus menyediakan ekosistem terpadu yang menghubungkan seluruh departemen operasional bisnis Anda tanpa sekat.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* HRM Module */}
            <div className="bg-gray-50 border border-gray-100 rounded-3xl p-6 hover:shadow-lg transition-all duration-300 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shadow-xs">
                  <UsersRound className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-gray-900">Human Resources (HRM)</h3>
                  <p className="text-gray-500 text-xs mt-2 leading-relaxed">
                    Pengelolaan cabang, data karyawan terpusat, pengajuan cuti, pencatatan absensi kehadiran WFO/WFH, hingga rekap payroll bulanan otomatis.
                  </p>
                </div>
              </div>
              <Link href="/login" className="text-xs font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1 mt-6">
                Buka Modul HRM <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Inventory Module */}
            <div className="bg-gray-50 border border-gray-100 rounded-3xl p-6 hover:shadow-lg transition-all duration-300 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center shadow-xs">
                  <Package className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-gray-900">Inventory & Gudang</h3>
                  <p className="text-gray-500 text-xs mt-2 leading-relaxed">
                    Pelacakan stok minimal, mutasi pemindahan barang antar gudang cabang, pengelompokan kategori dan satuan produk, serta stok opname fisik.
                  </p>
                </div>
              </div>
              <Link href="/login" className="text-xs font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1 mt-6">
                Buka Modul Gudang <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Purchasing Module */}
            <div className="bg-gray-50 border border-gray-100 rounded-3xl p-6 hover:shadow-lg transition-all duration-300 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shadow-xs">
                  <ShoppingCart className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-gray-900">Purchasing & Pemasok</h3>
                  <p className="text-gray-500 text-xs mt-2 leading-relaxed">
                    Pengadaan barang melalui Purchase Orders (PO), pengarsipan data supplier/pemasok, bukti penerimaan barang masuk (Receipts), dan faktur pembelian.
                  </p>
                </div>
              </div>
              <Link href="/login" className="text-xs font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1 mt-6">
                Buka Modul Purchasing <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Sales Module */}
            <div className="bg-gray-50 border border-gray-100 rounded-3xl p-6 hover:shadow-lg transition-all duration-300 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shadow-xs">
                  <Briefcase className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-gray-900">Sales & Penagihan</h3>
                  <p className="text-gray-500 text-xs mt-2 leading-relaxed">
                    Pembuatan dokumen Quotation penawaran harga resmi, pemrosesan Sales Orders (SO), invoice penagihan faktur, dan pencatatan kuitansi kas masuk.
                  </p>
                </div>
              </div>
              <Link href="/login" className="text-xs font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1 mt-6">
                Buka Modul Sales <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section id="stats" className="py-20 bg-gray-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/80 to-teal-950/80 z-10"></div>
        
        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-20 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="space-y-1">
            <span className="block text-4xl sm:text-5xl font-extrabold text-emerald-400">99.9%</span>
            <span className="block text-xs text-gray-400 uppercase tracking-widest font-semibold">Server Uptime</span>
          </div>
          <div className="space-y-1">
            <span className="block text-4xl sm:text-5xl font-extrabold text-emerald-400">200+</span>
            <span className="block text-xs text-gray-400 uppercase tracking-widest font-semibold">Perusahaan B2B</span>
          </div>
          <div className="space-y-1">
            <span className="block text-4xl sm:text-5xl font-extrabold text-emerald-400">15K+</span>
            <span className="block text-xs text-gray-400 uppercase tracking-widest font-semibold">Transaksi Harian</span>
          </div>
          <div className="space-y-1">
            <span className="block text-4xl sm:text-5xl font-extrabold text-emerald-400">24/7</span>
            <span className="block text-xs text-gray-400 uppercase tracking-widest font-semibold">Dukungan Teknis</span>
          </div>
        </div>
      </section>

      {/* CTA Bottom Section */}
      <section className="py-20 lg:py-28 px-6 lg:px-12 bg-white text-center relative overflow-hidden">
        <div className="max-w-3xl mx-auto space-y-6 relative z-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-gray-900">
            Siap Mengoptimalkan Operasional Bisnis Anda?
          </h2>
          <p className="text-gray-500 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Dapatkan uji coba gratis selama 14 hari tanpa kartu kredit. Rasakan kemudahan kendali penuh bisnis Anda hari ini.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row justify-center gap-3">
            <Link
              href="/register"
              className="btn btn-emerald bg-emerald-500 hover:bg-emerald-600 border-none text-white font-bold px-8 h-12 rounded-xl shadow-md shadow-emerald-500/10"
            >
              Coba Gratis Sekarang
            </Link>
            <Link
              href="/login"
              className="btn btn-outline border-gray-300 hover:bg-gray-100 text-gray-700 font-bold px-8 h-12 rounded-xl"
            >
              Hubungi Tim Sales
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-50 border-t border-gray-200/60 py-12 px-6 lg:px-12 text-center text-xs text-gray-500">
        <div className="max-w-7xl mx-auto space-y-4">
          <div className="flex items-center justify-center gap-2">
            <div className="w-6 h-6 rounded-md bg-emerald-500 flex items-center justify-center shadow-xs">
              <Bolt className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-display font-bold text-gray-900">Nimbus ERP</span>
          </div>
          <p>&copy; 2026 PT Sinergi Nusantara Raya. Hak cipta dilindungi undang-undang.</p>
        </div>
      </footer>

    </div>
  );
}
