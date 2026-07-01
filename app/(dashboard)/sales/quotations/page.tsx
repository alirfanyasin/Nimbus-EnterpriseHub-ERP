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
  Printer,
  ThumbsUp,
  ThumbsDown,
  DollarSign,
  Clock,
  Send,
  FileText,
} from "lucide-react";

interface QTItem {
  sku: string;
  name: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

interface Quotation {
  id: string;
  qtNumber: string;
  date: string;
  validUntil: string;
  customerName: string;
  items: QTItem[];
  grandTotal: number;
  status: "Draft" | "Sent" | "Accepted" | "Declined" | "Expired";
  notes: string;
}

const initialQuotations: Quotation[] = [
  {
    id: "1",
    qtNumber: "QT-2026-001",
    date: "2026-07-01",
    validUntil: "2026-07-15",
    customerName: "PT Indofood Sukses Makmur Tbk",
    items: [
      {
        sku: "SKU-ELC-001",
        name: "MacBook Pro M3 Max 16-inch",
        quantity: 3,
        unitPrice: 54999000,
        totalPrice: 164997000,
      },
    ],
    grandTotal: 164997000,
    status: "Sent",
    notes: "Penawaran laptop divisi kreatif.",
  },
  {
    id: "2",
    qtNumber: "QT-2026-002",
    date: "2026-06-25",
    validUntil: "2026-07-10",
    customerName: "PT Tokopedia",
    items: [
      {
        sku: "SKU-OFC-082",
        name: "Meja Kerja Minimalis Kayu Jati",
        quantity: 15,
        unitPrice: 2890000,
        totalPrice: 43350000,
      },
    ],
    grandTotal: 43350000,
    status: "Accepted",
    notes: "Pengadaan furnitur lantai baru Gedung Tokopedia Tower.",
  },
  {
    id: "3",
    qtNumber: "QT-2026-003",
    date: "2026-06-10",
    validUntil: "2026-06-24",
    customerName: "Budi Pratama",
    items: [
      {
        sku: "SKU-ELC-002",
        name: "iPhone 15 Pro Max 256GB Black Titanium",
        quantity: 1,
        unitPrice: 23999000,
        totalPrice: 23999000,
      },
    ],
    grandTotal: 23999000,
    status: "Expired",
    notes: "Pembelian pribadi unit HP operasional toko.",
  },
];

const availableCustomers = [
  "PT Indofood Sukses Makmur Tbk",
  "PT Tokopedia",
  "Budi Pratama",
  "CV Global Niaga",
];

const availableProducts = [
  { sku: "SKU-ELC-001", name: "MacBook Pro M3 Max 16-inch", price: 54999000 },
  { sku: "SKU-ELC-002", name: "iPhone 15 Pro Max 256GB Black Titanium", price: 23999000 },
  { sku: "SKU-OFC-051", name: "Kursi Kerja Ergonomis Jaring", price: 1650000 },
  { sku: "SKU-OFC-082", name: "Meja Kerja Minimalis Kayu Jati", price: 2890000 },
  { sku: "SKU-OFC-105", name: "Kertas HVS A4 80gsm Sinar Dunia", price: 265000 },
];

export default function QuotationsPage() {
  const [quotations, setQuotations] = useState<Quotation[]>(initialQuotations);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<"All" | "Draft" | "Sent" | "Accepted" | "Declined" | "Expired">("All");

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<"add" | "delete" | "view">("add");
  const [selectedQT, setSelectedQT] = useState<Quotation | null>(null);

  // Form states (Single item quotation for simplicity in mock UI)
  const [formData, setFormData] = useState({
    customerName: availableCustomers[0],
    sku: availableProducts[0].sku,
    quantity: 1,
    unitPrice: availableProducts[0].price,
    notes: "",
  });

  // Calculate statistics
  const totalQTs = quotations.length;
  const grandTotalValue = quotations
    .filter((q) => q.status === "Accepted")
    .reduce((acc, curr) => acc + curr.grandTotal, 0);

  const pendingCount = quotations.filter((q) => q.status === "Sent").length;
  const acceptedCount = quotations.filter((q) => q.status === "Accepted").length;

  // Filtered list
  const filteredQuotations = quotations.filter((q) => {
    const matchesSearch =
      q.qtNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.notes.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = filterStatus === "All" || q.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  // Format currency helper
  const formatRupiah = (num: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(num);
  };

  // Open modals
  const openAddModal = () => {
    setFormData({
      customerName: availableCustomers[0],
      sku: availableProducts[0].sku,
      quantity: 1,
      unitPrice: availableProducts[0].price,
      notes: "",
    });
    setModalType("add");
    setIsModalOpen(true);
  };

  const openDeleteModal = (q: Quotation) => {
    setSelectedQT(q);
    setModalType("delete");
    setIsModalOpen(true);
  };

  const openViewModal = (q: Quotation) => {
    setSelectedQT(q);
    setModalType("view");
    setIsModalOpen(true);
  };

  // Actions
  const handleAcceptQT = (id: string) => {
    setQuotations(
      quotations.map((q) => (q.id === id ? { ...q, status: "Accepted" } : q))
    );
  };

  const handleDeclineQT = (id: string) => {
    setQuotations(
      quotations.map((q) => (q.id === id ? { ...q, status: "Declined" } : q))
    );
  };

  const handleSendQT = (id: string) => {
    setQuotations(
      quotations.map((q) => (q.id === id ? { ...q, status: "Sent" } : q))
    );
  };

  // Submit handlers
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const prod = availableProducts.find((p) => p.sku === formData.sku);
    const prodName = prod ? prod.name : "Produk";
    const qty = Number(formData.quantity) || 1;
    const price = Number(formData.unitPrice) || 0;
    const total = qty * price;

    const formatted: Quotation = {
      id: Date.now().toString(),
      qtNumber: `QT-2026-${(quotations.length + 1).toString().padStart(3, "0")}`,
      date: new Date().toISOString().split("T")[0],
      validUntil: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split("T")[0], // 14 days validity
      customerName: formData.customerName,
      items: [
        {
          sku: formData.sku,
          name: prodName,
          quantity: qty,
          unitPrice: price,
          totalPrice: total,
        },
      ],
      grandTotal: total,
      status: "Draft",
      notes: formData.notes,
    };

    setQuotations([formatted, ...quotations]);
    setIsModalOpen(false);
  };

  const handleDelete = () => {
    if (selectedQT) {
      setQuotations(quotations.filter((q) => q.id !== selectedQT.id));
      setIsModalOpen(false);
      setSelectedQT(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold font-display text-gray-900">Quotations (Penawaran Harga)</h1>
          <p className="text-sm text-gray-500 mt-1">
            Buat pengajuan harga penawaran produk ke prospek klien B2B / B2C, pantau status respon klien, serta cetak lampiran quotation resmi.
          </p>
        </div>
        <button
          onClick={openAddModal}
          className="btn btn-emerald bg-emerald-500 hover:bg-emerald-600 border-none text-white gap-2 flex items-center justify-center self-start sm:self-auto"
        >
          <Plus className="w-5 h-5" />
          Buat Penawaran Baru
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total QTs */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center shrink-0">
            <FileText className="w-6 h-6 text-gray-500" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-semibold block uppercase">Total Penawaran</span>
            <span className="text-2xl font-bold text-gray-900">{totalQTs} Pengajuan</span>
          </div>
        </div>

        {/* Total Deal Value */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
            <DollarSign className="w-6 h-6 text-emerald-500" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-semibold block uppercase font-display">Omzet Deal (Accepted)</span>
            <span className="text-lg sm:text-xl font-bold text-gray-900">{formatRupiah(grandTotalValue)}</span>
          </div>
        </div>

        {/* Sent Card */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
            <Send className="w-6 h-6 text-blue-500" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-semibold block uppercase">Penawaran Dikirim</span>
            <span className="text-2xl font-bold text-gray-900">{pendingCount} Klien</span>
          </div>
        </div>

        {/* Accepted Card */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6 text-emerald-500" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-semibold block uppercase">Deal Disetujui</span>
            <span className="text-2xl font-bold text-gray-900">{acceptedCount} Proyek</span>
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
                placeholder="Cari No. QT, Customer, Keterangan..."
                className="input input-sm input-bordered w-full pl-9 h-10 bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Status Filter Tab Group */}
            <div className="join border border-gray-200 bg-white p-0.5 rounded-lg h-10">
              {(["All", "Draft", "Sent", "Accepted", "Declined", "Expired"] as const).map((status) => (
                <button
                  key={status}
                  onClick={() => setFilterStatus(status)}
                  className={`btn btn-xs join-item h-full px-3 border-none font-semibold ${
                    filterStatus === status
                      ? "bg-emerald-500 text-white hover:bg-emerald-600"
                      : "bg-transparent text-gray-500 hover:text-gray-900"
                  }`}
                >
                  {status === "All"
                    ? "Semua"
                    : status === "Draft"
                    ? "Draft"
                    : status === "Sent"
                    ? "Terkirim"
                    : status === "Accepted"
                    ? "Disetujui"
                    : status === "Declined"
                    ? "Ditolak"
                    : "Tempo"}
                </button>
              ))}
            </div>
          </div>
          <div className="text-xs text-gray-500 font-medium self-end md:self-auto">
            Menampilkan <span className="text-gray-900 font-semibold">{filteredQuotations.length}</span> Penawaran
          </div>
        </div>

        {/* Table list */}
        <div className="overflow-x-auto">
          <table className="table table-md w-full min-w-[950px] whitespace-nowrap">
            <thead>
              <tr className="border-b border-gray-100 text-gray-500 bg-gray-50/40">
                <th className="font-semibold text-xs py-4 pl-6">NO. PENAWARAN</th>
                <th className="font-semibold text-xs py-4">TANGGAL</th>
                <th className="font-semibold text-xs py-4">BATAS BERLAKU</th>
                <th className="font-semibold text-xs py-4">NAMA PELANGGAN (KLIEN)</th>
                <th className="font-semibold text-xs py-4">TOTAL PENAWARAN</th>
                <th className="font-semibold text-xs py-4">STATUS REASON</th>
                <th className="font-semibold text-xs py-4 pr-6 text-right">AKSI PERSATUAN & CETAK</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredQuotations.length > 0 ? (
                filteredQuotations.map((q) => (
                  <tr key={q.id} className="hover:bg-gray-50/70 transition-colors">
                    <td className="py-4 pl-6">
                      <span className="font-mono text-xs font-semibold text-gray-650 bg-gray-100 px-2.5 py-1 rounded">
                        {q.qtNumber}
                      </span>
                    </td>
                    <td className="py-4 text-gray-600 text-sm">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-gray-400" />
                        <span>{q.date}</span>
                      </div>
                    </td>
                    <td className="py-4 text-rose-600 text-sm font-medium">
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-rose-455" />
                        <span>{q.validUntil}</span>
                      </div>
                    </td>
                    <td className="py-4 font-semibold text-gray-900 text-sm">
                      {q.customerName}
                    </td>
                    <td className="py-4 text-gray-900 text-sm font-bold">
                      {formatRupiah(q.grandTotal)}
                    </td>
                    <td className="py-4">
                      {q.status === "Accepted" ? (
                        <span className="inline-flex text-nowrap items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Disetujui (Deal)
                        </span>
                      ) : q.status === "Sent" ? (
                        <span className="inline-flex text-nowrap items-center gap-1 text-xs font-semibold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full">
                          <Send className="w-3.5 h-3.5" />
                          Terkirim
                        </span>
                      ) : q.status === "Declined" ? (
                        <span className="inline-flex text-nowrap items-center gap-1 text-xs font-semibold text-rose-700 bg-rose-50 px-2.5 py-1 rounded-full">
                          <XCircle className="w-3.5 h-3.5" />
                          Ditolak
                        </span>
                      ) : q.status === "Expired" ? (
                        <span className="inline-flex text-nowrap items-center gap-1 text-xs font-semibold text-gray-500 bg-gray-150 px-2.5 py-1 rounded-full">
                          <Clock className="w-3.5 h-3.5 text-gray-400" />
                          Kedaluwarsa
                        </span>
                      ) : (
                        <span className="inline-flex text-nowrap items-center gap-1 text-xs font-semibold text-gray-600 bg-gray-100 px-2.5 py-1 rounded-full">
                          <FileText className="w-3.5 h-3.5 text-gray-400" />
                          Draft
                        </span>
                      )}
                    </td>
                    <td className="py-4 pr-6 text-right">
                      <div className="flex justify-end items-center gap-1.5">
                        {/* Operations based on status */}
                        {q.status === "Draft" && (
                          <button
                            onClick={() => handleSendQT(q.id)}
                            className="btn btn-sm btn-ghost text-blue-600 hover:bg-blue-50 font-semibold gap-1 py-1 px-2.5"
                          >
                            <Send className="w-3.5 h-3.5" /> Kirim Klien
                          </button>
                        )}
                        {q.status === "Sent" && (
                          <div className="flex gap-1 border-r border-gray-100 pr-2">
                            <button
                              onClick={() => handleAcceptQT(q.id)}
                              className="btn btn-square btn-ghost btn-sm text-emerald-500 hover:text-white hover:bg-emerald-500"
                              title="Terima Deal"
                            >
                              <ThumbsUp className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeclineQT(q.id)}
                              className="btn btn-square btn-ghost btn-sm text-rose-500 hover:text-white hover:bg-rose-50"
                              title="Tolak Penawaran"
                            >
                              <ThumbsDown className="w-4 h-4" />
                            </button>
                          </div>
                        )}
                        <button
                          onClick={() => openViewModal(q)}
                          className="btn btn-square btn-ghost btn-sm text-gray-500 hover:text-blue-600 hover:bg-blue-50"
                          title="Cetak/Lihat PDF"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => openDeleteModal(q)}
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
                  <td colSpan={7} className="text-center py-12 text-gray-400 text-sm">
                    Tidak ada data penawaran harga (Quotation) yang cocok.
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

            {modalType === "view" && selectedQT ? (
              // QUOTATION PRINT PREVIEW MODAL
              <div className="space-y-6">
                <div className="text-center border-b border-gray-100 pb-4">
                  <h3 className="text-lg font-bold text-gray-900 font-display">QUOTATION (PENAWARAN HARGA)</h3>
                  <span className="text-xs text-gray-400 block mt-1 uppercase font-semibold">
                    No: {selectedQT.qtNumber} | Tanggal Penawaran: {selectedQT.date}
                  </span>
                </div>

                {/* Company details */}
                <div className="grid grid-cols-2 gap-4 text-xs text-gray-650">
                  <div>
                    <span className="text-gray-400 block uppercase font-semibold">Dari (Penerbit Penawaran)</span>
                    <span className="font-bold text-gray-800 block text-sm mt-0.5">PT Sinergi Nusantara Raya</span>
                    <span>Noble House Lt. 32, Mega Kuningan</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block uppercase font-semibold">Kepada (Calon Klien)</span>
                    <span className="font-bold text-gray-800 block text-sm mt-0.5">{selectedQT.customerName}</span>
                    <span>Valid Hingga: {selectedQT.validUntil}</span>
                  </div>
                </div>

                {/* Items Breakdown Table */}
                <div className="border border-gray-100 rounded-xl overflow-hidden mt-3">
                  <table className="table table-sm w-full text-xs">
                    <thead>
                      <tr className="bg-gray-50/50 text-gray-500 font-semibold border-b border-gray-100">
                        <th className="py-2.5 pl-4">SKU</th>
                        <th className="py-2.5">NAMA BARANG / JASA</th>
                        <th className="py-2.5 text-center">QTY</th>
                        <th className="py-2.5">HARGA UNIT</th>
                        <th className="py-2.5 pr-4 text-right">TOTAL</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {selectedQT.items.map((item, idx) => (
                        <tr key={idx} className="text-gray-850">
                          <td className="py-3 pl-4 font-mono">{item.sku}</td>
                          <td className="py-3 font-semibold">{item.name}</td>
                          <td className="py-3 text-center">{item.quantity} Unit</td>
                          <td className="py-3">{formatRupiah(item.unitPrice)}</td>
                          <td className="py-3 pr-4 text-right font-bold">{formatRupiah(item.totalPrice)}</td>
                        </tr>
                      ))}
                      <tr className="bg-emerald-50/40 text-emerald-800 font-bold text-sm">
                        <td colSpan={4} className="py-3 pl-4 text-right">Grand Total Penawaran:</td>
                        <td className="py-3 pr-4 text-right">{formatRupiah(selectedQT.grandTotal)}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* Notes */}
                <div className="text-xs space-y-1">
                  <span className="text-gray-400 block uppercase font-semibold">Syarat & Ketentuan Penawaran</span>
                  <p className="text-gray-705 italic">"{selectedQT.notes || "Harga belum termasuk pajak PPN 11%."}"</p>
                </div>

                {/* Signatures */}
                <div className="flex justify-between items-end pt-8 text-[11px] text-gray-500">
                  <div className="text-center w-28">
                    <span>Disiapkan Oleh,</span>
                    <div className="h-10"></div>
                    <span className="font-semibold text-gray-800 underline block">Sales Consultant</span>
                  </div>
                  <div className="text-center w-28">
                    <span>Persetujuan Klien,</span>
                    <div className="h-10"></div>
                    <span className="font-semibold text-gray-800 underline block">PIC Klien</span>
                  </div>
                </div>

                {/* Print button footer */}
                <div className="modal-action flex justify-end gap-2 pt-4 border-t border-gray-100">
                  <button
                    onClick={() => window.print()}
                    className="btn btn-sm btn-ghost text-gray-500 border border-gray-200 hover:bg-gray-50 gap-1.5"
                  >
                    <Printer className="w-4 h-4" /> Cetak Penawaran (QT)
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
                <h3 className="text-lg font-bold font-display text-gray-900">Buat Penawaran Harga Baru</h3>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold text-gray-700">Calon Pelanggan (Customer)</span>
                  </label>
                  <select
                    className="select select-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                    value={formData.customerName}
                    onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                  >
                    {availableCustomers.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold text-gray-700">Pilih Barang Penawaran</span>
                  </label>
                  <select
                    className="select select-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                    value={formData.sku}
                    onChange={(e) => {
                      const selectedSku = e.target.value;
                      const prod = availableProducts.find((p) => p.sku === selectedSku);
                      setFormData({
                        ...formData,
                        sku: selectedSku,
                        unitPrice: prod ? prod.price : 0,
                      });
                    }}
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
                      <span className="label-text font-semibold text-gray-700">Kuantitas Penawaran</span>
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

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700">Harga Jual Unit (Rupiah)</span>
                    </label>
                    <input
                      type="number"
                      required
                      className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.unitPrice}
                      onChange={(e) => setFormData({ ...formData, unitPrice: Number(e.target.value) || 0 })}
                    />
                  </div>
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold text-gray-700 font-display">Syarat & Ketentuan Penawaran</span>
                  </label>
                  <textarea
                    required
                    placeholder="Tulis termin pengiriman, validitas harga, dsb..."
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
                    Simpan Draft Penawaran
                  </button>
                </div>
              </form>
            ) : (
              // DELETE CONFIRMATION MODAL
              <div className="space-y-4">
                <h3 className="text-lg font-bold font-display text-gray-900">Konfirmasi Hapus</h3>
                <p className="text-sm text-gray-500">
                  Apakah Anda yakin ingin menghapus quotation penawaran{" "}
                  <span className="font-semibold text-gray-800">{selectedQT?.qtNumber}</span>?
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
                    Hapus Penawaran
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
