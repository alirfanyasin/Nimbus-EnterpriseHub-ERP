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
  Truck,
  FileCheck,
  UserCheck,
  Printer,
  AlertTriangle,
} from "lucide-react";

interface ReceivedItem {
  sku: string;
  name: string;
  poQty: number;
  receivedQty: number;
  damagedQty: number;
}

interface GoodsReceipt {
  id: string;
  grNumber: string;
  date: string;
  poNumber: string;
  supplierName: string;
  warehouseName: string;
  receivedBy: string;
  items: ReceivedItem[];
  status: "Verified" | "Pending";
  notes: string;
}

const initialReceipts: GoodsReceipt[] = [
  {
    id: "1",
    grNumber: "GR-2026-001",
    date: "2026-06-20 14:00",
    poNumber: "PO-2026-003",
    supplierName: "PT Sinar Dunia Perkasa",
    warehouseName: "Gudang Utama Jakarta",
    receivedBy: "Joko Susilo",
    items: [
      {
        sku: "SKU-OFC-105",
        name: "Kertas HVS A4 80gsm Sinar Dunia",
        poQty: 50,
        receivedQty: 50,
        damagedQty: 0,
      },
    ],
    status: "Verified",
    notes: "Kertas diterima dalam kondisi kering, segel aman.",
  },
  {
    id: "2",
    grNumber: "GR-2026-002",
    date: "2026-06-28 11:30",
    poNumber: "PO-2026-002",
    supplierName: "CV Jati Luhur Furniture",
    warehouseName: "Gudang Distribusi Bandung",
    receivedBy: "Agus Setiawan",
    items: [
      {
        sku: "SKU-OFC-082",
        name: "Meja Kerja Minimalis Kayu Jati",
        poQty: 10,
        receivedQty: 9,
        damagedQty: 1,
      },
    ],
    status: "Verified",
    notes: "Satu unit meja pecah di bagian kaki (diajukan retur ke vendor).",
  },
];

const availablePOs = [
  { poNumber: "PO-2026-001", supplier: "PT Synnex Metrodata Indonesia", warehouse: "Gudang Utama Jakarta", sku: "SKU-ELC-001", name: "MacBook Pro M3 Max 16-inch", qty: 5 },
  { poNumber: "PO-2026-004", supplier: "CV Packindo Lestari", warehouse: "Gudang Transit Surabaya", sku: "SKU-PKG-004", name: "Kardus Cokelat Tebal", qty: 500 },
];

export default function GoodsReceiptPage() {
  const [receipts, setReceipts] = useState<GoodsReceipt[]>(initialReceipts);
  const [searchQuery, setSearchQuery] = useState("");

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<"add" | "delete" | "view">("add");
  const [selectedReceipt, setSelectedReceipt] = useState<GoodsReceipt | null>(null);

  // Form states
  const [formData, setFormData] = useState({
    poNumber: availablePOs[0].poNumber,
    receivedBy: "",
    receivedQty: 0,
    damagedQty: 0,
    notes: "",
  });

  // Calculate statistics
  const totalReceipts = receipts.length;
  
  const totalItemsReceived = receipts.reduce(
    (acc, curr) => acc + curr.items.reduce((sum, i) => sum + i.receivedQty, 0),
    0
  );

  const totalDamaged = receipts.reduce(
    (acc, curr) => acc + curr.items.reduce((sum, i) => sum + i.damagedQty, 0),
    0
  );

  const pendingPOs = availablePOs.length;

  // Filtered list
  const filteredReceipts = receipts.filter((r) => {
    return (
      r.grNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.poNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.supplierName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.receivedBy.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  // Open modals
  const openAddModal = () => {
    const defaultPO = availablePOs[0];
    setFormData({
      poNumber: defaultPO.poNumber,
      receivedBy: "",
      receivedQty: defaultPO.qty,
      damagedQty: 0,
      notes: "",
    });
    setModalType("add");
    setIsModalOpen(true);
  };

  const openDeleteModal = (r: GoodsReceipt) => {
    setSelectedReceipt(r);
    setModalType("delete");
    setIsModalOpen(true);
  };

  const openViewModal = (r: GoodsReceipt) => {
    setSelectedReceipt(r);
    setModalType("view");
    setIsModalOpen(true);
  };

  // Submit handlers
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const poRef = availablePOs.find((p) => p.poNumber === formData.poNumber);
    if (!poRef) return;

    const formatted: GoodsReceipt = {
      id: Date.now().toString(),
      grNumber: `GR-2026-${(receipts.length + 1).toString().padStart(3, "0")}`,
      date: new Date().toISOString().replace("T", " ").substring(0, 16),
      poNumber: poRef.poNumber,
      supplierName: poRef.supplier,
      warehouseName: poRef.warehouse,
      receivedBy: formData.receivedBy,
      items: [
        {
          sku: poRef.sku,
          name: poRef.name,
          poQty: poRef.qty,
          receivedQty: Number(formData.receivedQty) || poRef.qty,
          damagedQty: Number(formData.damagedQty) || 0,
        },
      ],
      status: "Verified",
      notes: formData.notes,
    };

    setReceipts([formatted, ...receipts]);
    setIsModalOpen(false);
  };

  const handleDelete = () => {
    if (selectedReceipt) {
      setReceipts(receipts.filter((r) => r.id !== selectedReceipt.id));
      setIsModalOpen(false);
      setSelectedReceipt(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold font-display text-gray-900">Goods Receipts (GR)</h1>
          <p className="text-sm text-gray-500 mt-1">
            Catat penerimaan barang masuk ke gudang dari supplier, verifikasi kecocokan jumlah barang PO, serta laporkan barang cacat.
          </p>
        </div>
        <button
          onClick={openAddModal}
          className="btn btn-emerald bg-emerald-500 hover:bg-emerald-600 border-none text-white gap-2 flex items-center justify-center self-start sm:self-auto"
        >
          <Plus className="w-5 h-5" />
          Proses Penerimaan (GR)
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total GR Card */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center shrink-0">
            <FileCheck className="w-6 h-6 text-gray-500" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-semibold block uppercase">Total Bukti GR</span>
            <span className="text-2xl font-bold text-gray-900">{totalReceipts} Dokumen</span>
          </div>
        </div>

        {/* Total Items Received */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
            <UserCheck className="w-6 h-6 text-emerald-500" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-semibold block uppercase font-display">Barang Diterima</span>
            <span className="text-2xl font-bold text-emerald-650">+{totalItemsReceived} Pcs</span>
          </div>
        </div>

        {/* Total Damaged/Returns */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-12 h-12 rounded-xl bg-rose-50 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-6 h-6 text-rose-500" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-semibold block uppercase">Barang Rusak</span>
            <span className="text-2xl font-bold text-rose-650">{totalDamaged} Pcs</span>
          </div>
        </div>

        {/* Pending PO arrivals */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center shrink-0">
            <Truck className="w-6 h-6 text-amber-500" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-semibold block uppercase">Antrean Transit PO</span>
            <span className="text-2xl font-bold text-gray-900">{pendingPOs} Pengiriman</span>
          </div>
        </div>
      </div>

      {/* Main Card Container */}
      <div className="bg-white border border-gray-100 rounded-2xl shadow-xs overflow-hidden">
        {/* Search & Filter Bar */}
        <div className="p-5 border-b border-gray-100 flex flex-col sm:flex-row gap-4 justify-between items-center bg-gray-50/50">
          <div className="relative w-full sm:w-80">
            <span className="absolute inset-y-0 left-3 flex items-center text-gray-400">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              placeholder="Cari No. GR, Ref PO, Vendor, Penerima..."
              className="input input-sm input-bordered w-full pl-9 h-10 bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="text-xs text-gray-500 font-medium self-end sm:self-auto">
            Menampilkan <span className="text-gray-900 font-semibold">{filteredReceipts.length}</span> Bukti GR
          </div>
        </div>

        {/* Table list */}
        <div className="overflow-x-auto">
          <table className="table table-md w-full min-w-[950px] whitespace-nowrap">
            <thead>
              <tr className="border-b border-gray-100 text-gray-500 bg-gray-50/40">
                <th className="font-semibold text-xs py-4 pl-6">NO. BUKTI GR</th>
                <th className="font-semibold text-xs py-4">TANGGAL MASUK</th>
                <th className="font-semibold text-xs py-4">REFERENSI PO</th>
                <th className="font-semibold text-xs py-4">PEMASOK / VENDOR</th>
                <th className="font-semibold text-xs py-4">GUDANG PENYIMPANAN</th>
                <th className="font-semibold text-xs py-4">STAF PENERIMA (CHECKER)</th>
                <th className="font-semibold text-xs py-4">STATUS VERIFIKASI</th>
                <th className="font-semibold text-xs py-4 pr-6 text-right">AKSI</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredReceipts.length > 0 ? (
                filteredReceipts.map((r) => (
                  <tr key={r.id} className="hover:bg-gray-50/70 transition-colors">
                    <td className="py-4 pl-6">
                      <span className="font-mono text-xs font-semibold text-gray-650 bg-gray-100 px-2.5 py-1 rounded">
                        {r.grNumber}
                      </span>
                    </td>
                    <td className="py-4 text-gray-600 text-sm">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-gray-400" />
                        <span>{r.date}</span>
                      </div>
                    </td>
                    <td className="py-4">
                      <span className="font-mono text-xs font-semibold text-blue-650 bg-blue-50 px-2 py-0.5 rounded">
                        {r.poNumber}
                      </span>
                    </td>
                    <td className="py-4 font-semibold text-gray-900 text-sm">
                      {r.supplierName}
                    </td>
                    <td className="py-4 text-gray-700 text-sm">
                      <div className="flex items-center gap-1.5">
                        <Building className="w-4 h-4 text-gray-400" />
                        <span>{r.warehouseName}</span>
                      </div>
                    </td>
                    <td className="py-4 font-medium text-gray-700 text-sm">
                      <div className="flex items-center gap-1.5">
                        <UserCheck className="w-4 h-4 text-gray-400" />
                        <span>{r.receivedBy}</span>
                      </div>
                    </td>
                    <td className="py-4">
                      <span className="inline-flex text-nowrap items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Verified (Cocok)
                      </span>
                    </td>
                    <td className="py-4 pr-6 text-right">
                      <div className="flex justify-end gap-1">
                        <button
                          onClick={() => openViewModal(r)}
                          className="btn btn-square btn-ghost btn-sm text-gray-500 hover:text-blue-600 hover:bg-blue-50"
                          title="Detail Penerimaan"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => openDeleteModal(r)}
                          className="btn btn-square btn-ghost btn-sm text-gray-400 hover:text-rose-600 hover:bg-rose-50"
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
                    Tidak ada bukti penerimaan barang (GR) yang cocok.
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
          <div className="modal-box max-w-xl bg-white border border-gray-100 rounded-2xl shadow-xl p-6 relative">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute right-4 top-4 text-gray-400 hover:text-gray-600 p-1.5 hover:bg-gray-100 rounded-full transition"
            >
              <X className="w-5 h-5" />
            </button>

            {modalType === "view" && selectedReceipt ? (
              // GR DETAILS PRINT MODAL
              <div className="space-y-6">
                <div className="text-center border-b border-gray-100 pb-4">
                  <h3 className="text-lg font-bold text-gray-900 font-display">GOODS RECEIPT (GR)</h3>
                  <span className="text-xs text-gray-400 block mt-1 uppercase font-semibold">
                    No. Bukti: {selectedReceipt.grNumber} | Tanggal Masuk: {selectedReceipt.date}
                  </span>
                </div>

                {/* Company details */}
                <div className="grid grid-cols-2 gap-4 text-xs text-gray-650">
                  <div>
                    <span className="text-gray-400 block uppercase font-semibold">Diterima Di Gudang</span>
                    <span className="font-bold text-gray-800 block text-sm mt-0.5">{selectedReceipt.warehouseName}</span>
                    <span>Ref No. PO: {selectedReceipt.poNumber}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block uppercase font-semibold">Pengirim (Pemasok)</span>
                    <span className="font-bold text-gray-800 block text-sm mt-0.5">{selectedReceipt.supplierName}</span>
                    <span>Staf Penerima: {selectedReceipt.receivedBy}</span>
                  </div>
                </div>

                {/* Received Items Breakdown Table */}
                <div className="border border-gray-100 rounded-xl overflow-hidden mt-3">
                  <table className="table table-sm w-full text-xs">
                    <thead>
                      <tr className="bg-gray-50/50 text-gray-500 font-semibold border-b border-gray-100">
                        <th className="py-2.5 pl-4">SKU</th>
                        <th className="py-2.5">NAMA BARANG</th>
                        <th className="py-2.5 text-center">QTY DI ORDER (PO)</th>
                        <th className="py-2.5 text-center text-emerald-700">QTY DITERIMA (GR)</th>
                        <th className="py-2.5 text-center text-rose-700 pr-4">QTY RUSAK/CATAT</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {selectedReceipt.items.map((item, idx) => (
                        <tr key={idx} className="text-gray-850">
                          <td className="py-3 pl-4 font-mono">{item.sku}</td>
                          <td className="py-3 font-semibold">{item.name}</td>
                          <td className="py-3 text-center">{item.poQty} Unit</td>
                          <td className="py-3 text-center font-bold text-emerald-600">{item.receivedQty} Unit</td>
                          <td className="py-3 text-center font-bold text-rose-600 pr-4">{item.damagedQty} Unit</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Notes */}
                <div className="text-xs space-y-1">
                  <span className="text-gray-400 block uppercase font-semibold">Catatan Pemeriksaan Barang</span>
                  <p className="text-gray-700 italic">"{selectedReceipt.notes || "Tidak ada catatan."}"</p>
                </div>

                {/* Signatures */}
                <div className="flex justify-between items-end pt-8 text-[11px] text-gray-500">
                  <div className="text-center w-28">
                    <span>Vendor Delivery,</span>
                    <div className="h-10"></div>
                    <span className="font-semibold text-gray-800 underline block">Kurir Logistik</span>
                  </div>
                  <div className="text-center w-28">
                    <span>Gudang Penerima,</span>
                    <div className="h-10"></div>
                    <span className="font-semibold text-gray-800 underline block">{selectedReceipt.receivedBy}</span>
                  </div>
                </div>

                {/* Print button footer */}
                <div className="modal-action flex justify-end gap-2 pt-4 border-t border-gray-100">
                  <button
                    onClick={() => window.print()}
                    className="btn btn-sm btn-ghost text-gray-500 border border-gray-200 hover:bg-gray-50 gap-1.5"
                  >
                    <Printer className="w-4 h-4" /> Cetak Bukti GR
                  </button>
                  <button
                    onClick={() => setIsModalOpen(false)}
                    className="btn btn-sm bg-emerald-500 hover:bg-emerald-600 text-white border-none"
                  >
                    Tutup
                  </button>
                </div>
              </div>
            ) : modalType === "add" ? (
              // ADD FORM MODAL
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-lg font-bold font-display text-gray-900">Proses Penerimaan Barang (GR)</h3>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold text-gray-700">Referensi Purchase Order (PO)</span>
                  </label>
                  <select
                    className="select select-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                    value={formData.poNumber}
                    onChange={(e) => {
                      const selected = e.target.value;
                      const po = availablePOs.find((p) => p.poNumber === selected);
                      setFormData({
                        ...formData,
                        poNumber: selected,
                        receivedQty: po ? po.qty : 0,
                      });
                    }}
                  >
                    {availablePOs.map((p) => (
                      <option key={p.poNumber} value={p.poNumber}>
                        {p.poNumber} - {p.supplier} ({p.name})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold text-gray-700">Nama Checker / Penerima</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Nama staf gudang pemeriksa"
                    className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                    value={formData.receivedBy}
                    onChange={(e) => setFormData({ ...formData, receivedBy: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700 text-emerald-700">Jumlah Diterima (Baik)</span>
                    </label>
                    <input
                      type="number"
                      required
                      min="0"
                      className="input input-bordered w-full bg-white border-gray-200 text-gray-850 focus:outline-none focus:border-emerald-500"
                      value={formData.receivedQty}
                      onChange={(e) => setFormData({ ...formData, receivedQty: Number(e.target.value) || 0 })}
                    />
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700 text-rose-700">Jumlah Rusak / Cacat</span>
                    </label>
                    <input
                      type="number"
                      required
                      min="0"
                      className="input input-bordered w-full bg-white border-gray-200 text-gray-850 focus:outline-none focus:border-emerald-500"
                      value={formData.damagedQty}
                      onChange={(e) => setFormData({ ...formData, damagedQty: Number(e.target.value) || 0 })}
                    />
                  </div>
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold text-gray-700">Keterangan / Kondisi Box</span>
                  </label>
                  <textarea
                    required
                    placeholder="Tulis detail catatan pemeriksaan fisik box..."
                    rows={2}
                    className="textarea textarea-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500 text-xs"
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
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
                    Verifikasi Penerimaan
                  </button>
                </div>
              </form>
            ) : (
              // DELETE CONFIRMATION MODAL
              <div className="space-y-4">
                <h3 className="text-lg font-bold font-display text-gray-900">Konfirmasi Hapus</h3>
                <p className="text-sm text-gray-500">
                  Apakah Anda yakin ingin menghapus Bukti Penerimaan (GR){" "}
                  <span className="font-semibold text-gray-800">{selectedReceipt?.grNumber}</span>?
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
                    Hapus Bukti GR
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
