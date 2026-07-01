"use client";

import React, { useState } from "react";
import {
  Plus,
  Search,
  ArrowLeftRight,
  Edit2,
  Trash2,
  CheckCircle2,
  XCircle,
  X,
  Building,
  Calendar,
  Layers,
  ArrowUpRight,
  ArrowDownLeft,
} from "lucide-react";

interface StockRecord {
  id: string;
  sku: string;
  productName: string;
  warehouseCode: string;
  warehouseName: string;
  quantity: number;
  minAlert: number;
  lastUpdated: string;
}

const initialStock: StockRecord[] = [
  {
    id: "1",
    sku: "SKU-ELC-001",
    productName: "MacBook Pro M3 Max 16-inch",
    warehouseCode: "WH-JKT-01",
    warehouseName: "Gudang Utama Jakarta",
    quantity: 10,
    minAlert: 3,
    lastUpdated: "2026-07-01 10:30",
  },
  {
    id: "2",
    sku: "SKU-ELC-001",
    productName: "MacBook Pro M3 Max 16-inch",
    warehouseCode: "WH-BDG-02",
    warehouseName: "Gudang Distribusi Bandung",
    quantity: 5,
    minAlert: 2,
    lastUpdated: "2026-06-29 14:15",
  },
  {
    id: "3",
    sku: "SKU-ELC-002",
    productName: "iPhone 15 Pro Max 256GB Black Titanium",
    warehouseCode: "WH-JKT-01",
    warehouseName: "Gudang Utama Jakarta",
    quantity: 25,
    minAlert: 5,
    lastUpdated: "2026-07-01 09:00",
  },
  {
    id: "4",
    sku: "SKU-ELC-002",
    productName: "iPhone 15 Pro Max 256GB Black Titanium",
    warehouseCode: "WH-SBY-03",
    warehouseName: "Gudang Transit Surabaya",
    quantity: 10,
    minAlert: 5,
    lastUpdated: "2026-07-01 11:20",
  },
  {
    id: "5",
    sku: "SKU-OFC-051",
    productName: "Kursi Kerja Ergonomis Jaring",
    warehouseCode: "WH-BDG-02",
    warehouseName: "Gudang Distribusi Bandung",
    quantity: 4,
    minAlert: 5,
    lastUpdated: "2026-06-25 16:40",
  },
  {
    id: "6",
    sku: "SKU-OFC-082",
    productName: "Meja Kerja Minimalis Kayu Jati",
    warehouseCode: "WH-SBY-03",
    warehouseName: "Gudang Transit Surabaya",
    quantity: 12,
    minAlert: 3,
    lastUpdated: "2026-06-28 13:00",
  },
];

const availableProducts = [
  { sku: "SKU-ELC-001", name: "MacBook Pro M3 Max 16-inch" },
  { sku: "SKU-ELC-002", name: "iPhone 15 Pro Max 256GB Black Titanium" },
  { sku: "SKU-OFC-051", name: "Kursi Kerja Ergonomis Jaring" },
  { sku: "SKU-OFC-082", name: "Meja Kerja Minimalis Kayu Jati" },
];

const availableWarehouses = [
  { code: "WH-JKT-01", name: "Gudang Utama Jakarta" },
  { code: "WH-BDG-02", name: "Gudang Distribusi Bandung" },
  { code: "WH-SBY-03", name: "Gudang Transit Surabaya" },
];

export default function StockManagementPage() {
  const [stockRecords, setStockRecords] = useState<StockRecord[]>(initialStock);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterWarehouse, setFilterWarehouse] = useState("All");

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<"adjust" | "transfer">("adjust");
  const [selectedRecord, setSelectedRecord] = useState<StockRecord | null>(null);

  // Form states
  const [adjustForm, setAdjustForm] = useState({
    type: "In" as "In" | "Out",
    quantity: 0,
    note: "",
  });

  const [transferForm, setTransferForm] = useState({
    sku: availableProducts[0].sku,
    sourceWH: availableWarehouses[0].code,
    targetWH: availableWarehouses[1].code,
    quantity: 0,
    note: "",
  });

  // Calculate statistics
  const totalItemsCount = stockRecords.reduce((acc, curr) => acc + curr.quantity, 0);
  const lowStockCount = stockRecords.filter((r) => r.quantity <= r.minAlert).length;
  const totalLocations = new Set(stockRecords.map((r) => r.warehouseCode)).size;

  // Filtered list
  const filteredStock = stockRecords.filter((rec) => {
    const matchesSearch =
      rec.productName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rec.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rec.warehouseName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesWH = filterWarehouse === "All" || rec.warehouseCode === filterWarehouse;
    return matchesSearch && matchesWH;
  });

  // Open modals
  const openAdjustModal = (rec: StockRecord) => {
    setSelectedRecord(rec);
    setAdjustForm({ type: "In", quantity: 0, note: "" });
    setModalType("adjust");
    setIsModalOpen(true);
  };

  const openTransferModal = () => {
    setTransferForm({
      sku: availableProducts[0].sku,
      sourceWH: availableWarehouses[0].code,
      targetWH: availableWarehouses[1].code,
      quantity: 0,
      note: "",
    });
    setModalType("transfer");
    setIsModalOpen(true);
  };

  // Submit handlers
  const handleAdjustSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRecord) return;

    const change = adjustForm.type === "In" ? adjustForm.quantity : -adjustForm.quantity;
    const newQty = Math.max(0, selectedRecord.quantity + change);

    setStockRecords(
      stockRecords.map((rec) =>
        rec.id === selectedRecord.id
          ? {
              ...rec,
              quantity: newQty,
              lastUpdated: new Date().toISOString().replace("T", " ").substring(0, 16),
            }
          : rec
      )
    );
    setIsModalOpen(false);
  };

  const handleTransferSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const sourceRec = stockRecords.find(
      (r) => r.sku === transferForm.sku && r.warehouseCode === transferForm.sourceWH
    );

    if (!sourceRec || sourceRec.quantity < transferForm.quantity) {
      alert("Error: Stok di gudang asal tidak mencukupi!");
      return;
    }

    // Deduct from source
    const updatedSourceQty = sourceRec.quantity - transferForm.quantity;

    // Find target or create new entry
    const targetRec = stockRecords.find(
      (r) => r.sku === transferForm.sku && r.warehouseCode === transferForm.targetWH
    );

    let updatedRecords = stockRecords.map((rec) => {
      if (rec.id === sourceRec.id) {
        return {
          ...rec,
          quantity: updatedSourceQty,
          lastUpdated: new Date().toISOString().replace("T", " ").substring(0, 16),
        };
      }
      if (targetRec && rec.id === targetRec.id) {
        return {
          ...rec,
          quantity: rec.quantity + transferForm.quantity,
          lastUpdated: new Date().toISOString().replace("T", " ").substring(0, 16),
        };
      }
      return rec;
    });

    // If target record didn't exist, append it
    if (!targetRec) {
      const prod = availableProducts.find((p) => p.sku === transferForm.sku);
      const wh = availableWarehouses.find((w) => w.code === transferForm.targetWH);
      const newRec: StockRecord = {
        id: Date.now().toString(),
        sku: transferForm.sku,
        productName: prod ? prod.name : "Produk Baru",
        warehouseCode: transferForm.targetWH,
        warehouseName: wh ? wh.name : "Gudang Baru",
        quantity: transferForm.quantity,
        minAlert: 5,
        lastUpdated: new Date().toISOString().replace("T", " ").substring(0, 16),
      };
      updatedRecords.push(newRec);
    }

    setStockRecords(updatedRecords);
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold font-display text-gray-900">Stock Management (Stok Lokasi)</h1>
          <p className="text-sm text-gray-500 mt-1">
            Pantau sebaran stok barang di setiap gudang fisik, lakukan penyesuaian stok masuk/keluar, dan transfer mutasi antar gudang.
          </p>
        </div>
        <button
          onClick={openTransferModal}
          className="btn btn-emerald bg-emerald-500 hover:bg-emerald-600 border-none text-white gap-2 flex items-center justify-center self-start sm:self-auto"
        >
          <ArrowLeftRight className="w-5 h-5" />
          Mutasi / Transfer Stok
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Quantity Card */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center shrink-0">
            <Layers className="w-6 h-6 text-gray-500" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-semibold block uppercase">Total Fisik Stok</span>
            <span className="text-2xl font-bold text-gray-900">{totalItemsCount.toLocaleString()} Pcs</span>
          </div>
        </div>

        {/* Total Locations Card */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
            <Building className="w-6 h-6 text-blue-500" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-semibold block uppercase">Lokasi Gudang</span>
            <span className="text-2xl font-bold text-gray-900">{totalLocations} Lokasi</span>
          </div>
        </div>

        {/* Low Stock Card */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center shrink-0">
            <ArrowDownLeft className="w-6 h-6 text-amber-500" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-semibold block uppercase">Lokasi Stok Kritis</span>
            <span className="text-2xl font-bold text-gray-900">{lowStockCount} Gudang</span>
          </div>
        </div>

        {/* Transfer Stats Card */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
            <ArrowLeftRight className="w-6 h-6 text-emerald-500" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-semibold block uppercase">Total Transaksi Mutasi</span>
            <span className="text-2xl font-bold text-gray-900">12 Berhasil</span>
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
                placeholder="Cari SKU, nama produk, gudang..."
                className="input input-sm input-bordered w-full pl-9 h-10 bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Warehouse Dropdown Filter */}
            <div className="relative w-full sm:w-48">
              <select
                className="select select-bordered select-sm w-full h-10 bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500 font-medium"
                value={filterWarehouse}
                onChange={(e) => setFilterWarehouse(e.target.value)}
              >
                <option value="All">Semua Gudang</option>
                {availableWarehouses.map((w) => (
                  <option key={w.code} value={w.code}>
                    {w.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="text-xs text-gray-500 font-medium self-end md:self-auto">
            Menampilkan <span className="text-gray-900 font-semibold">{filteredStock.length}</span> Entri Lokasi Stok
          </div>
        </div>

        {/* Table list */}
        <div className="overflow-x-auto">
          <table className="table table-md w-full min-w-[950px] whitespace-nowrap">
            <thead>
              <tr className="border-b border-gray-100 text-gray-500 bg-gray-50/40">
                <th className="font-semibold text-xs py-4 pl-6">SKU / KODE</th>
                <th className="font-semibold text-xs py-4">NAMA PRODUK</th>
                <th className="font-semibold text-xs py-4">LOKASI GUDANG</th>
                <th className="font-semibold text-xs py-4">STOK FISIK</th>
                <th className="font-semibold text-xs py-4">BATAS MINIMUM</th>
                <th className="font-semibold text-xs py-4">TANGGAL PEMBARUAN</th>
                <th className="font-semibold text-xs py-4">STATUS ALERTI</th>
                <th className="font-semibold text-xs py-4 pr-6 text-right">AKSI CEPAT</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredStock.length > 0 ? (
                filteredStock.map((rec) => (
                  <tr key={rec.id} className="hover:bg-gray-50/70 transition-colors">
                    <td className="py-4 pl-6">
                      <span className="font-mono text-xs font-semibold text-gray-600 bg-gray-100 px-2.5 py-1 rounded">
                        {rec.sku}
                      </span>
                    </td>
                    <td className="py-4 font-semibold text-gray-900 text-sm">
                      {rec.productName}
                    </td>
                    <td className="py-4">
                      <div className="flex items-center gap-1.5 text-gray-700 text-sm">
                        <Building className="w-4 h-4 text-gray-400" />
                        <span>{rec.warehouseName}</span>
                      </div>
                    </td>
                    <td className="py-4 font-bold text-gray-800 text-sm">
                      {rec.quantity} Pcs
                    </td>
                    <td className="py-4 text-gray-600 text-sm">
                      {rec.minAlert} Pcs
                    </td>
                    <td className="py-4 text-xs text-gray-500">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-gray-400" />
                        <span>{rec.lastUpdated}</span>
                      </div>
                    </td>
                    <td className="py-4">
                      {rec.quantity === 0 ? (
                        <span className="inline-flex text-nowrap items-center gap-1 text-xs font-semibold text-rose-700 bg-rose-50 px-2.5 py-1 rounded-full">
                          <XCircle className="w-3 h-3" /> Habis
                        </span>
                      ) : rec.quantity <= rec.minAlert ? (
                        <span className="inline-flex text-nowrap items-center gap-1 text-xs font-semibold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full">
                          <ArrowDownLeft className="w-3 h-3" /> Stok Kritis
                        </span>
                      ) : (
                        <span className="inline-flex text-nowrap items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                          <CheckCircle2 className="w-3 h-3" /> Aman
                        </span>
                      )}
                    </td>
                    <td className="py-4 pr-6 text-right">
                      <button
                        onClick={() => openAdjustModal(rec)}
                        className="btn btn-sm btn-ghost text-emerald-600 hover:bg-emerald-50 font-semibold px-2"
                      >
                        Sesuaikan Stok
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={8} className="text-center py-12 text-gray-400 text-sm">
                    Tidak ada catatan lokasi stok yang cocok.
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
          <div className="modal-box max-w-md bg-white border border-gray-100 rounded-2xl shadow-xl p-6 relative">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute right-4 top-4 text-gray-400 hover:text-gray-600 p-1.5 hover:bg-gray-100 rounded-full transition"
            >
              <X className="w-5 h-5" />
            </button>

            {modalType === "adjust" && selectedRecord ? (
              // ADJUST STOCK MODAL
              <form onSubmit={handleAdjustSubmit} className="space-y-4">
                <h3 className="text-lg font-bold font-display text-gray-900">Penyesuaian Stok Fisik</h3>
                
                <div className="border-b border-gray-100 pb-3 text-sm text-gray-600 space-y-1">
                  <div>
                    <span className="text-xs text-gray-400 uppercase block font-semibold">Produk</span>
                    <span className="font-semibold text-gray-800">{selectedRecord.productName}</span>
                  </div>
                  <div className="pt-2">
                    <span className="text-xs text-gray-400 uppercase block font-semibold">Gudang</span>
                    <span className="font-semibold text-gray-800">{selectedRecord.warehouseName}</span>
                  </div>
                  <div className="pt-2">
                    <span className="text-xs text-gray-400 uppercase block font-semibold">Stok Saat Ini</span>
                    <span className="font-bold text-emerald-600">{selectedRecord.quantity} Pcs</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700">Tipe Penyesuaian</span>
                    </label>
                    <select
                      className="select select-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={adjustForm.type}
                      onChange={(e) => setAdjustForm({ ...adjustForm, type: e.target.value as any })}
                    >
                      <option value="In">Stok Masuk (+)</option>
                      <option value="Out">Stok Keluar (-)</option>
                    </select>
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700">Jumlah Fisik</span>
                    </label>
                    <input
                      type="number"
                      required
                      min="1"
                      placeholder="Contoh: 10"
                      className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={adjustForm.quantity || ""}
                      onChange={(e) => setAdjustForm({ ...adjustForm, quantity: Number(e.target.value) || 0 })}
                    />
                  </div>
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold text-gray-700">Catatan / Alasan Penyesuaian</span>
                  </label>
                  <textarea
                    required
                    placeholder="Contoh: Stok opname berkala, Koreksi barang rusak..."
                    rows={2}
                    className="textarea textarea-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500 text-xs"
                    value={adjustForm.note}
                    onChange={(e) => setAdjustForm({ ...adjustForm, note: e.target.value })}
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
                    Terapkan Penyesuaian
                  </button>
                </div>
              </form>
            ) : (
              // TRANSFER STOCK MUTASI MODAL
              <form onSubmit={handleTransferSubmit} className="space-y-4">
                <h3 className="text-lg font-bold font-display text-gray-900">Mutasi / Transfer Stok Antar Gudang</h3>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold text-gray-700">Pilih Produk</span>
                  </label>
                  <select
                    className="select select-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                    value={transferForm.sku}
                    onChange={(e) => setTransferForm({ ...transferForm, sku: e.target.value })}
                  >
                    {availableProducts.map((p) => (
                      <option key={p.sku} value={p.sku}>
                        {p.name} ({p.sku})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700 flex items-center gap-1">
                        <ArrowUpRight className="w-3.5 h-3.5 text-rose-500" /> Gudang Asal
                      </span>
                    </label>
                    <select
                      className="select select-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={transferForm.sourceWH}
                      onChange={(e) => setTransferForm({ ...transferForm, sourceWH: e.target.value })}
                    >
                      {availableWarehouses.map((w) => (
                        <option key={w.code} value={w.code}>
                          {w.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700 flex items-center gap-1">
                        <ArrowDownLeft className="w-3.5 h-3.5 text-emerald-500" /> Gudang Tujuan
                      </span>
                    </label>
                    <select
                      className="select select-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={transferForm.targetWH}
                      onChange={(e) => setTransferForm({ ...transferForm, targetWH: e.target.value })}
                    >
                      {availableWarehouses.map((w) => (
                        <option key={w.code} value={w.code} disabled={w.code === transferForm.sourceWH}>
                          {w.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold text-gray-700">Jumlah Transfer</span>
                  </label>
                  <input
                    type="number"
                    required
                    min="1"
                    placeholder="Contoh: 5"
                    className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                    value={transferForm.quantity || ""}
                    onChange={(e) => setTransferForm({ ...transferForm, quantity: Number(e.target.value) || 0 })}
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold text-gray-700">Keterangan Transfer</span>
                  </label>
                  <textarea
                    required
                    placeholder="Tulis alasan mutasi barang..."
                    rows={2}
                    className="textarea textarea-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500 text-xs"
                    value={transferForm.note}
                    onChange={(e) => setTransferForm({ ...transferForm, note: e.target.value })}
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
                    Lakukan Mutasi Stok
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
