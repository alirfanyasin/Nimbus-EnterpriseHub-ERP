"use client";

import React from "react";
import dynamic from "next/dynamic";
import {
  TrendingUp,
  Users,
  Package,
  ShoppingCart,
  ArrowUpRight,
  ArrowDownLeft,
  Calendar,
  Download,
  Building,
  UserCheck,
  FileCheck,
  AlertTriangle,
  ArrowLeftRight,
  ThumbsUp,
} from "lucide-react";

// Import react-apexcharts dynamically to prevent SSR / "window is not defined" error
const ReactApexChart = dynamic(() => import("react-apexcharts"), {
  ssr: false,
});

export default function DashboardPage() {
  // Sales vs Procurement Chart Config (Area/Line)
  const salesSeries = [
    {
      name: "Penjualan (Sales)",
      data: [45000000, 62000000, 58000000, 85000000, 78000000, 112000000, 95000000],
    },
    {
      name: "Pengadaan (Purchasing)",
      data: [35000000, 120000000, 25000000, 90000000, 48000000, 75000000, 10500000],
    },
  ];

  const salesOptions: any = {
    chart: {
      type: "area",
      height: 260,
      toolbar: { show: false },
      fontFamily: '"Plus Jakarta Sans", sans-serif',
    },
    colors: ["#10B981", "#3B82F6"], // emerald and blue
    fill: {
      type: "gradient",
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.25,
        opacityTo: 0,
        stops: [0, 100],
      },
    },
    stroke: {
      curve: "smooth",
      width: 2.5,
    },
    dataLabels: {
      enabled: false,
    },
    legend: {
      show: false,
    },
    grid: {
      borderColor: "rgba(0, 0, 0, 0.04)",
      xaxis: { lines: { show: false } },
    },
    xaxis: {
      categories: ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"],
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: {
        style: {
          colors: "#9CA3AF",
          fontSize: "11px",
        },
      },
    },
    yaxis: {
      labels: {
        style: {
          colors: "#9CA3AF",
          fontSize: "11px",
        },
        formatter: (value: number) => {
          return "Rp " + (value / 1000000) + "M";
        },
      },
    },
    tooltip: {
      theme: "dark",
      x: { show: true },
    },
  };

  // Category Chart Config (Donut)
  const categorySeries = [54, 25, 12, 9];
  const categoryOptions: any = {
    chart: {
      type: "donut",
      fontFamily: '"Plus Jakarta Sans", sans-serif',
    },
    labels: ["Electronics", "Office Furniture", "Office Supplies", "Others"],
    colors: ["#10B981", "#3B82F6", "#F59E0B", "#8B5CF6"],
    stroke: {
      show: false,
    },
    legend: {
      show: false,
    },
    dataLabels: {
      enabled: false,
    },
    plotOptions: {
      pie: {
        donut: {
          size: "72%",
        },
      },
    },
    tooltip: {
      theme: "dark",
    },
  };

  // Format currency helper
  const formatRupiah = (num: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(num);
  };

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 fade-in">
        <div>
          <div className="flex items-center gap-2 text-xs text-gray-500 mb-1.5">
            <span>Workspace</span>
            <span className="text-gray-400">/</span>
            <span className="text-gray-700 font-medium">Dashboard Utama</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-gray-900">
            Selamat Datang Kembali, Aulia
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Berikut adalah rangkuman performa operasional seluruh modul ERP (HRM, Inventory, Purchasing, Sales) hari ini.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button className="px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition flex items-center gap-2">
            <Calendar className="w-4 h-4 text-gray-500" />
            <span>30 Hari Terakhir</span>
          </button>
          <button className="px-3 py-2 text-sm font-semibold text-white bg-emerald-500 hover:bg-emerald-600 rounded-lg transition flex items-center gap-2 shadow-xs">
            <Download className="w-4 h-4" />
            <span>Ekspor PDF</span>
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Sales Omzet */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
            <ShoppingCart className="w-6 h-6 text-emerald-500" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-semibold block uppercase">Omzet Penjualan</span>
            <span className="text-lg sm:text-xl font-bold text-gray-900">{formatRupiah(231846000)}</span>
          </div>
        </div>

        {/* Total PO Procurement */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
            <Building className="w-6 h-6 text-blue-500" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-semibold block uppercase">Pengadaan PO</span>
            <span className="text-lg sm:text-xl font-bold text-gray-900">{formatRupiah(271500000)}</span>
          </div>
        </div>

        {/* Total Inventory Assets */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-12 h-12 rounded-xl bg-violet-50 flex items-center justify-center shrink-0">
            <Package className="w-6 h-6 text-violet-500" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-semibold block uppercase font-display">Aset Inventori</span>
            <span className="text-lg sm:text-xl font-bold text-gray-900">{formatRupiah(1077580000)}</span>
          </div>
        </div>

        {/* Active Employees */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center shrink-0">
            <Users className="w-6 h-6 text-amber-500" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-semibold block uppercase">Karyawan Aktif</span>
            <span className="text-2xl font-bold text-gray-900">45 Karyawan</span>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sales Overview */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 p-5 shadow-2xs">
          <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
            <div>
              <h3 className="font-display font-bold text-gray-900">
                Arus Transaksi Penjualan vs Pengadaan
              </h3>
              <p className="text-xs text-gray-500 mt-0.5">
                Perbandingan grafik omzet penjualan dengan pengeluaran PO pemasok seminggu terakhir
              </p>
            </div>
            <div className="flex items-center gap-1 p-1 bg-gray-100 rounded-lg text-xs font-medium">
              <button className="px-2.5 py-1 rounded-md bg-white text-gray-900 shadow-xs">
                Minggu
              </button>
              <button className="px-2.5 py-1 rounded-md text-gray-500 hover:text-gray-900">
                Bulan
              </button>
              <button className="px-2.5 py-1 rounded-md text-gray-500 hover:text-gray-900">
                Tahun
              </button>
            </div>
          </div>
          <div className="flex items-center gap-5 mb-4">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
              <span className="text-xs text-gray-600 font-semibold">Penjualan (Sales)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span>
              <span className="text-xs text-gray-600 font-semibold">Pengadaan (Purchasing)</span>
            </div>
          </div>
          <div className="h-[260px] w-full">
            <ReactApexChart
              options={salesOptions}
              series={salesSeries}
              type="area"
              height="100%"
            />
          </div>
        </div>

        {/* Categories */}
        <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-2xs">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="font-display font-bold text-gray-900">
                Proporsi Aset Inventori
              </h3>
              <p className="text-xs text-gray-500 mt-0.5">Pembagian stok per kategori produk</p>
            </div>
          </div>
          <div className="relative h-[170px] mb-4 flex items-center justify-center">
            <div className="w-full h-full max-h-[170px] relative">
              <ReactApexChart
                options={categoryOptions}
                series={categorySeries}
                type="donut"
                height="100%"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="font-display text-lg font-bold text-gray-900">
                  Rp 1.077M
                </span>
                <span className="text-[10px] text-gray-400 font-semibold uppercase">Total Nilai</span>
              </div>
            </div>
          </div>
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                <span className="text-gray-655 font-medium">Electronics</span>
              </div>
              <span className="font-bold text-gray-900">54%</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                <span className="text-gray-655 font-medium">Office Furniture</span>
              </div>
              <span className="font-bold text-gray-900">25%</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                <span className="text-gray-655 font-medium">Office Supplies</span>
              </div>
              <span className="font-bold text-gray-900">12%</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-violet-500"></span>
                <span className="text-gray-655 font-medium">Others</span>
              </div>
              <span className="font-bold text-gray-900">9%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom rows */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Orders (Sales & PO) */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-2xs flex flex-col">
          <div className="flex items-center justify-between p-5 border-b border-gray-100 bg-gray-50/20">
            <div>
              <h3 className="font-display font-bold text-gray-900">
                Transaksi Transaksi Terkini
              </h3>
              <p className="text-xs text-gray-500 mt-0.5">
                Pesanan penjualan (Sales) dan pengadaan PO (Purchasing) terbaru
              </p>
            </div>
          </div>
          <div className="overflow-x-auto flex-1">
            <table className="table table-md w-full whitespace-nowrap">
              <thead>
                <tr className="text-left text-xs text-gray-500 bg-gray-50/40 border-b border-gray-100">
                  <th className="py-3.5 pl-6 font-semibold">NO. REFERENSI</th>
                  <th className="py-3.5 font-semibold">KLIEN / VENDOR</th>
                  <th className="py-3.5 font-semibold">NOMINAL TRANSAKSI</th>
                  <th className="py-3.5 font-semibold">MODUL ERP</th>
                  <th className="py-3.5 pr-6 text-right font-semibold">TANGGAL</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                <tr className="hover:bg-gray-50/50 transition-colors">
                  <td className="py-4 pl-6">
                    <span className="font-mono text-xs font-semibold text-gray-700 bg-gray-100 px-2 py-0.5 rounded">
                      SO-2026-001
                    </span>
                  </td>
                  <td className="py-4 font-semibold text-gray-900 text-sm">PT Tokopedia</td>
                  <td className="py-4 font-bold text-gray-900 text-sm">{formatRupiah(43350000)}</td>
                  <td className="py-4">
                    <span className="inline-flex items-center text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                      Sales Order
                    </span>
                  </td>
                  <td className="py-4 pr-6 text-right text-gray-500 text-xs font-medium">Hari ini, 12:30</td>
                </tr>
                <tr className="hover:bg-gray-50/50 transition-colors">
                  <td className="py-4 pl-6">
                    <span className="font-mono text-xs font-semibold text-gray-700 bg-gray-100 px-2 py-0.5 rounded">
                      PO-2026-001
                    </span>
                  </td>
                  <td className="py-4 font-semibold text-gray-900 text-sm">PT Synnex Metrodata</td>
                  <td className="py-4 font-bold text-rose-600 text-sm">{formatRupiah(240000000)}</td>
                  <td className="py-4">
                    <span className="inline-flex items-center text-xs font-semibold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full">
                      Purchasing PO
                    </span>
                  </td>
                  <td className="py-4 pr-6 text-right text-gray-500 text-xs font-medium">Hari ini, 10:15</td>
                </tr>
                <tr className="hover:bg-gray-50/50 transition-colors">
                  <td className="py-4 pl-6">
                    <span className="font-mono text-xs font-semibold text-gray-700 bg-gray-100 px-2 py-0.5 rounded">
                      SO-2026-002
                    </span>
                  </td>
                  <td className="py-4 font-semibold text-gray-900 text-sm">PT Indofood Tbk</td>
                  <td className="py-4 font-bold text-gray-900 text-sm">{formatRupiah(164997000)}</td>
                  <td className="py-4">
                    <span className="inline-flex items-center text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                      Sales Order
                    </span>
                  </td>
                  <td className="py-4 pr-6 text-right text-gray-500 text-xs font-medium">Kemarin</td>
                </tr>
                <tr className="hover:bg-gray-50/50 transition-colors">
                  <td className="py-4 pl-6">
                    <span className="font-mono text-xs font-semibold text-gray-700 bg-gray-100 px-2 py-0.5 rounded">
                      PO-2026-002
                    </span>
                  </td>
                  <td className="py-4 font-semibold text-gray-900 text-sm">CV Jati Luhur Furniture</td>
                  <td className="py-4 font-bold text-rose-600 text-sm">{formatRupiah(21000000)}</td>
                  <td className="py-4">
                    <span className="inline-flex items-center text-xs font-semibold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full">
                      Purchasing PO
                    </span>
                  </td>
                  <td className="py-4 pr-6 text-right text-gray-500 text-xs font-medium">25 Juni 2026</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Activity Logs (HRM & Stock) */}
        <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-2xs">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="font-display font-bold text-gray-900">Aktivitas Internal ERP</h3>
              <p className="text-xs text-gray-500 mt-0.5">Log absensi, cuti, dan mutasi barang harian</p>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              Live
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center text-xs shrink-0">
                <UserCheck className="w-4 h-4" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs text-gray-850 leading-relaxed">
                  <span className="font-semibold text-gray-950">Aulia Rahman</span> berhasil Check-In Kehadiran (WFO) tepat waktu.
                </p>
                <p className="text-[10px] text-gray-400 mt-0.5">10 menit yang lalu</p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center text-xs shrink-0">
                <ArrowLeftRight className="w-4 h-4" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs text-gray-850 leading-relaxed">
                  Mutasi barang <span className="font-semibold text-gray-950">MacBook Pro M3</span> dari Gudang Jakarta ke Bandung disetujui.
                </p>
                <p className="text-[10px] text-gray-400 mt-0.5">45 menit yang lalu</p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center text-xs shrink-0">
                <ThumbsUp className="w-4 h-4" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs text-gray-850 leading-relaxed">
                  Permohonan cuti tahunan <span className="font-semibold text-gray-950">Budi Santoso</span> (3 hari) disetujui oleh HRD.
                </p>
                <p className="text-[10px] text-gray-400 mt-0.5">2 jam yang lalu</p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center text-xs shrink-0">
                <AlertTriangle className="w-4 h-4" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs text-gray-850 leading-relaxed">
                  Stok barang <span className="font-semibold text-gray-950">Kertas HVS A4</span> di Gudang Jakarta mencapai batas minimum (0 Box).
                </p>
                <p className="text-[10px] text-gray-400 mt-0.5">3 jam yang lalu</p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-violet-50 text-violet-600 flex items-center justify-center text-xs shrink-0">
                <FileCheck className="w-4 h-4" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs text-gray-850 leading-relaxed">
                  Koreksi penyesuaian stok opname (+2 Pcs) <span className="font-semibold text-gray-950">MacBook Pro M3</span> diterbitkan.
                </p>
                <p className="text-[10px] text-gray-400 mt-0.5">5 jam yang lalu</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
