"use client";

import React, { useState } from "react";
import {
  Plus,
  Search,
  Eye,
  Trash2,
  CheckCircle2,
  XCircle,
  X,
  Building,
  Calendar,
  ArrowUpRight,
  ArrowDownLeft,
  FileText,
  Clock,
  ThumbsUp,
  ThumbsDown,
} from "lucide-react";

interface AdjustmentRecord {
  id: string;
  adjustmentNo: string;
  date: string;
  sku: string;
  productName: string;
  warehouseName: string;
  type: "Addition" | "Subtraction";
  quantity: number;
  reason: string;
  status: "Pending" | "Approved" | "Rejected";
}

const initialAdjustments: AdjustmentRecord[] = [
  {
    id: "1",
    adjustmentNo: "ADJ-2026-001",
    date: "2026-07-01 10:30",
    sku: "SKU-ELC-001",
    productName: "MacBook Pro M3 Max 16-inch",
    warehouseName: "Gudang Utama Jakarta",
    type: "Addition",
    quantity: 2,
    reason: "Selisih hasil stock opname tengah tahun (kelebihan fisik 2 unit).",
    status: "Pending",
  },
  {
    id: "2",
    adjustmentNo: "ADJ-2026-002",
    date: "2026-06-29 14:15",
    sku: "SKU-ELC-002",
    productName: "iPhone 15 Pro Max 256GB Black Titanium",
    warehouseName: "Gudang Utama Jakarta",
    type: "Subtraction",
    quantity: 1,
    reason: "Kondisi unit retak layar saat unboxing (di-scrap/dibuang).",
    status: "Approved",
  },
  {
    id: "3",
    adjustmentNo: "ADJ-2026-003",
    date: "2026-06-28 11:00",
    sku: "SKU-OFC-051",
    productName: "Kursi Kerja Ergonomis Jaring",
    warehouseName: "Gudang Distribusi Bandung",
    type: "Addition",
    quantity: 5,
    reason: "Pengembalian sampel pameran kantor.",
    status: "Approved",
  },
  {
    id: "4",
    adjustmentNo: "ADJ-2026-004",
    date: "2026-06-25 16:40",
    sku: "SKU-OFC-082",
    productName: "Meja Kerja Minimalis Kayu Jati",
    warehouseName: "Gudang Transit Surabaya",
    type: "Subtraction",
    quantity: 3,
    reason: "Rayap merusak permukaan meja di sudut gudang belakang.",
    status: "Rejected",
  },
];

const availableProducts = [
  { sku: "SKU-ELC-001", name: "MacBook Pro M3 Max 16-inch" },
  { sku: "SKU-ELC-002", name: "iPhone 15 Pro Max 256GB Black Titanium" },
  { sku: "SKU-OFC-051", name: "Kursi Kerja Ergonomis Jaring" },
  { sku: "SKU-OFC-082", name: "Meja Kerja Minimalis Kayu Jati" },
];

const availableWarehouses = [
  "Gudang Utama Jakarta",
  "Gudang Distribusi Bandung",
  "Gudang Transit Surabaya",
];

export default function StockAdjustmentsPage() {
  const [adjustments, setAdjustments] = useState<AdjustmentRecord[]>(initialAdjustments);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState<"All" | "Addition" | "Subtraction">("All");

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<"add" | "delete" | "view">("add");
  const [selectedRecord, setSelectedRecord] = useState<AdjustmentRecord | null>(null);

  // Form states
  const [formData, setFormData] = useState({
    sku: availableProducts[0].sku,
    warehouseName: availableWarehouses[0],
    type: "Addition" as "Addition" | "Subtraction",
    quantity: 1,
    reason: "",
  });

  // Calculate statistics
  const totalAdjustments = adjustments.length;
  
  const totalAdded = adjustments
    .filter((a) => a.type === "Addition" && a.status === "Approved")
    .reduce((acc, curr) => acc + curr.quantity, 0);

  const totalDeducted = adjustments
    .filter((a) => a.type === "Subtraction" && a.status === "Approved")
    .reduce((acc, curr) => acc + curr.quantity, 0);

  const pendingReview = adjustments.filter((a) => a.status === "Pending").length;

  // Filtered list
  const filteredAdjustments = adjustments.filter((adj) => {
    const matchesSearch =
      adj.productName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      adj.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
      adj.adjustmentNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      adj.reason.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesType = filterType === "All" || adj.type === filterType;
    return matchesSearch && matchesType;
  });

  // Open modals
  const openAddModal = () => {
    setFormData({
      sku: availableProducts[0].sku,
      warehouseName: availableWarehouses[0],
      type: "Addition",
      quantity: 1,
      reason: "",
    });
    setModalType("add");
    setIsModalOpen(true);
  };

  const openDeleteModal = (rec: AdjustmentRecord) => {
    setSelectedRecord(rec);
    setModalType("delete");
    setIsModalOpen(true);
  };

  const openViewModal = (rec: AdjustmentRecord) => {
    setSelectedRecord(rec);
    setModalType("view");
    setIsModalOpen(true);
  };

  // Status handlers
  const handleApprove = (id: string) => {
    setAdjustments(
      adjustments.map((a) => (a.id === id ? { ...a, status: "Approved" } : a))
    );
  };

  const handleReject = (id: string) => {
    setAdjustments(
      adjustments.map((a) => (a.id === id ? { ...a, status: "Rejected" } : a))
    );
  };

  // Submit handlers
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const prod = availableProducts.find((p) => p.sku === formData.sku);
    const prodName = prod ? prod.name : "Produk";

    const formattedRecord: AdjustmentRecord = {
      id: Date.now().toString(),
      adjustmentNo: `ADJ-2026-${(adjustments.length + 1).toString().padStart(3, "0")}`,
      date: new Date().toISOString().replace("T", " ").substring(0, 16),
      sku: formData.sku,
      productName: prodName,
      warehouseName: formData.warehouseName,
      type: formData.type,
      quantity: Number(formData.quantity) || 1,
      reason: formData.reason,
      status: "Pending",
    };

    setAdjustments([formattedRecord, ...adjustments]);
    setIsModalOpen(false);
  };

  const handleDelete = () => {
    if (selectedRecord) {
      setAdjustments(adjustments.filter((a) => a.id !== selectedRecord.id));
      setIsModalOpen(false);
      setSelectedRecord(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold font-display text-gray-900">Stock Adjustment (Koreksi Stok)</h1>
          <p className="text-sm text-gray-500 mt-1">
            Riwayat pencatatan penyesuaian/koreksi selisih jumlah barang secara manual berdasarkan stok opname berkala.
          </p>
        </div>
        <button
          onClick={openAddModal}
          className="btn btn-emerald bg-emerald-500 hover:bg-emerald-600 border-none text-white gap-2 flex items-center justify-center self-start sm:self-auto"
        >
          <Plus className="w-5 h-5" />
          Buat Pengajuan Koreksi
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Card */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center shrink-0">
            <FileText className="w-6 h-6 text-gray-500" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-semibold block uppercase">Total Transaksi</span>
            <span className="text-2xl font-bold text-gray-900">{totalAdjustments} Koreksi</span>
          </div>
        </div>

        {/* Total Added Card */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
            <ArrowUpRight className="w-6 h-6 text-emerald-500" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-semibold block uppercase">Stok Bertambah</span>
            <span className="text-2xl font-bold text-emerald-650">+{totalAdded} Pcs</span>
          </div>
        </div>

        {/* Total Deducted Card */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-12 h-12 rounded-xl bg-rose-50 flex items-center justify-center shrink-0">
            <ArrowDownLeft className="w-6 h-6 text-rose-500" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-semibold block uppercase">Stok Berkurang</span>
            <span className="text-2xl font-bold text-rose-650">-{totalDeducted} Pcs</span>
          </div>
        </div>

        {/* Pending Card */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center shrink-0">
            <Clock className="w-6 h-6 text-amber-500" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-semibold block uppercase">Menunggu Review</span>
            <span className="text-2xl font-bold text-gray-900">{pendingReview} Antrean</span>
          </div>
        </div>
      </div>

      {/* Main Card Container */}
      <div className="bg-white border border-gray-100 rounded-2xl shadow-xs overflow-hidden">
        {/* Search & Filter Bar */}
        <div className="p-5 border-b border-gray-100 flex flex-col md:flex-row gap-4 justify-between items-center bg-gray-50/50">
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            {/* Search Input */}
            <div className="relative w-full sm:w-64">
              <span className="absolute inset-y-0 left-3 flex items-center text-gray-400">
                <Search className="w-4 h-4" />
              </span>
              <input
                type="text"
                placeholder="Cari No. Koreksi, SKU, nama..."
                className="input input-sm input-bordered w-full pl-9 h-10 bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Type Filter Tab Group */}
            <div className="join border border-gray-200 bg-white p-0.5 rounded-lg h-10">
              {(["All", "Addition", "Subtraction"] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => setFilterType(type)}
                  className={`btn btn-xs join-item h-full px-3 border-none font-semibold ${
                    filterType === type
                      ? "bg-emerald-500 text-white hover:bg-emerald-600"
                      : "bg-transparent text-gray-500 hover:text-gray-900"
                  }`}
                >
                  {type === "All"
                    ? "Semua"
                    : type === "Addition"
                    ? "Tambah (+)"
                    : "Kurang (-)"}
                </button>
              ))}
            </div>
          </div>
          <div className="text-xs text-gray-500 font-medium self-end md:self-auto">
            Menampilkan <span className="text-gray-900 font-semibold">{filteredAdjustments.length}</span> Catatan Koreksi
          </div>
        </div>

        {/* Table list */}
        <div className="overflow-x-auto">
          <table className="table table-md w-full min-w-[950px] whitespace-nowrap">
            <thead>
              <tr className="border-b border-gray-100 text-gray-500 bg-gray-50/40">
                <th className="font-semibold text-xs py-4 pl-6">NO. KOREKSI</th>
                <th className="font-semibold text-xs py-4">TANGGAL</th>
                <th className="font-semibold text-xs py-4">SKU / PRODUK</th>
                <th className="font-semibold text-xs py-4">GUDANG</th>
                <th className="font-semibold text-xs py-4">JUMLAH KOREKSI</th>
                <th className="font-semibold text-xs py-4">ALASAN / CATATAN</th>
                <th className="font-semibold text-xs py-4">STATUS</th>
                <th className="font-semibold text-xs py-4 pr-6 text-right">AKSI VERIFIKASI</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredAdjustments.length > 0 ? (
                filteredAdjustments.map((rec) => (
                  <tr key={rec.id} className="hover:bg-gray-50/70 transition-colors">
                    <td className="py-4 pl-6">
                      <span className="font-mono text-xs font-semibold text-gray-650 bg-gray-100 px-2.5 py-1 rounded">
                        {rec.adjustmentNo}
                      </span>
                    </td>
                    <td className="py-4 text-xs text-gray-500">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-gray-400" />
                        <span>{rec.date}</span>
                      </div>
                    </td>
                    <td className="py-4">
                      <div>
                        <span className="font-semibold text-gray-900 block text-sm">{rec.productName}</span>
                        <span className="text-xs text-gray-400 block mt-0.5 font-mono">{rec.sku}</span>
                      </div>
                    </td>
                    <td className="py-4 text-gray-700 text-sm">
                      <div className="flex items-center gap-1.5">
                        <Building className="w-4 h-4 text-gray-400" />
                        <span>{rec.warehouseName}</span>
                      </div>
                    </td>
                    <td className="py-4">
                      {rec.type === "Addition" ? (
                        <span className="font-bold text-emerald-600 text-sm flex items-center gap-0.5">
                          <ArrowUpRight className="w-3.5 h-3.5" /> +{rec.quantity} Pcs
                        </span>
                      ) : (
                        <span className="font-bold text-rose-600 text-sm flex items-center gap-0.5">
                          <ArrowDownLeft className="w-3.5 h-3.5" /> -{rec.quantity} Pcs
                        </span>
                      )}
                    </td>
                    <td className="py-4">
                      <span className="text-xs text-gray-450 block max-w-xs truncate" title={rec.reason}>
                        {rec.reason}
                      </span>
                    </td>
                    <td className="py-4">
                      {rec.status === "Approved" ? (
                        <span className="inline-flex text-nowrap items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Approved
                        </span>
                      ) : rec.status === "Rejected" ? (
                        <span className="inline-flex text-nowrap items-center gap-1 text-xs font-semibold text-rose-700 bg-rose-50 px-2.5 py-1 rounded-full">
                          <XCircle className="w-3.5 h-3.5" />
                          Rejected
                        </span>
                      ) : (
                        <span className="inline-flex text-nowrap items-center gap-1 text-xs font-semibold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full">
                          <Clock className="w-3.5 h-3.5" />
                          Pending
                        </span>
                      )}
                    </td>
                    <td className="py-4 pr-6 text-right">
                      <div className="flex justify-end items-center gap-1.5">
                        {rec.status === "Pending" && (
                          <div className="flex gap-1 border-r border-gray-100 pr-2">
                            <button
                              onClick={() => handleApprove(rec.id)}
                              className="btn btn-square btn-ghost btn-sm text-emerald-500 hover:text-white hover:bg-emerald-500"
                              title="Setujui Koreksi"
                            >
                              <ThumbsUp className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleReject(rec.id)}
                              className="btn btn-square btn-ghost btn-sm text-rose-500 hover:text-white hover:bg-rose-500"
                              title="Tolak Koreksi"
                            >
                              <ThumbsDown className="w-4 h-4" />
                            </button>
                          </div>
                        )}
                        <button
                          onClick={() => openViewModal(rec)}
                          className="btn btn-square btn-ghost btn-sm text-gray-500 hover:text-blue-600 hover:bg-blue-50"
                          title="Detail"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => openDeleteModal(rec)}
                          className="btn btn-square btn-ghost btn-sm text-gray-500 hover:text-rose-600 hover:bg-rose-50"
                          title="Hapus"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={8} className="text-center py-12 text-gray-400 text-sm">
                    Tidak ada catatan koreksi stok yang cocok.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Dialog */}
      {isModalOpen && (
        <div className="modal modal-open bg-black/40 backdrop-blur-xs flex items-center justify-center z-50">
          <div className="modal-box max-w-lg bg-white border border-gray-100 rounded-2xl shadow-xl p-6 relative">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute right-4 top-4 text-gray-400 hover:text-gray-600 p-1.5 hover:bg-gray-100 rounded-full transition"
            >
              <X className="w-5 h-5" />
            </button>

            {modalType === "view" && selectedRecord ? (
              // DETAIL VIEW MODAL
              <div className="space-y-5">
                <div className="flex items-center gap-3.5 border-b border-gray-100 pb-4">
                  <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center text-gray-700">
                    <FileText className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">Rincian Penyesuaian</h3>
                    <span className="font-mono text-xs font-semibold text-gray-500 bg-gray-100 px-2 py-0.5 rounded mt-1 inline-block">
                      No: {selectedRecord.adjustmentNo}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div className="space-y-1">
                    <span className="text-xs text-gray-400 block uppercase font-semibold">Produk</span>
                    <span className="text-gray-800 font-semibold">{selectedRecord.productName}</span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs text-gray-400 block uppercase font-semibold">SKU / Kode</span>
                    <span className="text-gray-850 font-mono font-semibold">{selectedRecord.sku}</span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs text-gray-400 block uppercase font-semibold">Gudang Penyimpanan</span>
                    <span className="text-gray-800 font-semibold flex items-center gap-1.5">
                      <Building className="w-4 h-4 text-gray-400" /> {selectedRecord.warehouseName}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs text-gray-400 block uppercase font-semibold">Jenis Koreksi</span>
                    <div>
                      {selectedRecord.type === "Addition" ? (
                        <span className="font-bold text-emerald-600 flex items-center gap-0.5">
                          <ArrowUpRight className="w-4 h-4" /> Tambah (+{selectedRecord.quantity} Pcs)
                        </span>
                      ) : (
                        <span className="font-bold text-rose-600 flex items-center gap-0.5">
                          <ArrowDownLeft className="w-4 h-4" /> Kurang (-{selectedRecord.quantity} Pcs)
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs text-gray-400 block uppercase font-semibold">Tanggal Log</span>
                    <span className="text-gray-800 font-semibold">{selectedRecord.date}</span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs text-gray-400 block uppercase font-semibold">Status Persetujuan</span>
                    <div>
                      {selectedRecord.status === "Approved" ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Approved
                        </span>
                      ) : selectedRecord.status === "Rejected" ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-700 bg-rose-50 px-2.5 py-1 rounded-full">
                          <XCircle className="w-3.5 h-3.5" /> Rejected
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full">
                          <Clock className="w-3.5 h-3.5 text-amber-500" /> Pending Review
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="space-y-1 sm:col-span-2">
                    <span className="text-xs text-gray-400 block uppercase font-semibold">Alasan Koreksi / Catatan</span>
                    <p className="text-gray-700 leading-relaxed text-xs">{selectedRecord.reason || "-"}</p>
                  </div>
                </div>

                <div className="modal-action flex justify-end pt-2 border-t border-gray-100">
                  <button
                    onClick={() => setIsModalOpen(false)}
                    className="btn btn-ghost text-gray-600 border border-gray-200 hover:bg-gray-50"
                  >
                    Tutup
                  </button>
                </div>
              </div>
            ) : modalType === "add" ? (
              // ADD FORM MODAL
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-lg font-bold font-display text-gray-900">Buat Koreksi Stok Baru</h3>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold text-gray-700">Pilih Produk</span>
                  </label>
                  <select
                    className="select select-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                    value={formData.sku}
                    onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                  >
                    {availableProducts.map((p) => (
                      <option key={p.sku} value={p.sku}>
                        {p.name} ({p.sku})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold text-gray-700">Gudang Fisik</span>
                  </label>
                  <select
                    className="select select-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                    value={formData.warehouseName}
                    onChange={(e) => setFormData({ ...formData, warehouseName: e.target.value })}
                  >
                    {availableWarehouses.map((w) => (
                      <option key={w} value={w}>
                        {w}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700">Tipe Penyesuaian</span>
                    </label>
                    <select
                      className="select select-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.type}
                      onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
                    >
                      <option value="Addition">Penambahan Stok (+)</option>
                      <option value="Subtraction">Pengurangan Stok (-)</option>
                    </select>
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700">Jumlah Koreksi (Pcs)</span>
                    </label>
                    <input
                      type="number"
                      required
                      min="1"
                      placeholder="Contoh: 10"
                      className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.quantity}
                      onChange={(e) => setFormData({ ...formData, quantity: Number(e.target.value) || 1 })}
                    />
                  </div>
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold text-gray-700">Catatan / Alasan Detail</span>
                  </label>
                  <textarea
                    required
                    placeholder="Tulis alasan lengkap koreksi stok fisik ini..."
                    rows={3}
                    className="textarea textarea-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500 text-xs"
                    value={formData.reason}
                    onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                  />
                </div>

                <div className="modal-action flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="btn btn-ghost text-gray-500 border border-gray-200 hover:bg-gray-50"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="btn bg-emerald-500 hover:bg-emerald-600 text-white border-none"
                  >
                    Ajukan Koreksi
                  </button>
                </div>
              </form>
            ) : (
              // DELETE CONFIRMATION MODAL
              <div className="space-y-4">
                <h3 className="text-lg font-bold font-display text-gray-900">Konfirmasi Hapus</h3>
                <p className="text-sm text-gray-500">
                  Apakah Anda yakin ingin menghapus catatan koreksi stok{" "}
                  <span className="font-semibold text-gray-800">{selectedRecord?.adjustmentNo}</span>?
                  Tindakan ini tidak dapat dibatalkan.
                </p>
                <div className="modal-action flex justify-end gap-2 pt-2">
                  <button
                    onClick={() => setIsModalOpen(false)}
                    className="btn btn-ghost text-gray-500 border border-gray-200 hover:bg-gray-50"
                  >
                    Batal
                  </button>
                  <button
                    onClick={handleDelete}
                    className="btn bg-rose-500 hover:bg-rose-600 text-white border-none"
                  >
                    Hapus Catatan
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
