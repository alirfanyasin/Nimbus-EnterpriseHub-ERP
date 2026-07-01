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
  ShoppingBag,
  Printer,
  ThumbsUp,
  Package,
  DollarSign,
  Clock,
  ArrowUpRight,
} from "lucide-react";

interface POItem {
  sku: string;
  name: string;
  quantity: number;
  unitCost: number;
  totalCost: number;
}

interface PurchaseOrder {
  id: string;
  poNumber: string;
  date: string;
  supplierName: string;
  warehouseName: string;
  items: POItem[];
  grandTotal: number;
  status: "Pending" | "Ordered" | "Received" | "Cancelled";
  notes: string;
}

const initialOrders: PurchaseOrder[] = [
  {
    id: "1",
    poNumber: "PO-2026-001",
    date: "2026-07-01",
    supplierName: "PT Synnex Metrodata Indonesia",
    warehouseName: "Gudang Utama Jakarta",
    items: [
      {
        sku: "SKU-ELC-001",
        name: "MacBook Pro M3 Max 16-inch",
        quantity: 5,
        unitCost: 48000000,
        totalCost: 240000000,
      },
    ],
    grandTotal: 240000000,
    status: "Pending",
    notes: "Pengadaan laptop tim developer baru.",
  },
  {
    id: "2",
    poNumber: "PO-2026-002",
    date: "2026-06-25",
    supplierName: "CV Jati Luhur Furniture",
    warehouseName: "Gudang Distribusi Bandung",
    items: [
      {
        sku: "SKU-OFC-082",
        name: "Meja Kerja Minimalis Kayu Jati",
        quantity: 10,
        unitCost: 2100000,
        totalCost: 21000000,
      },
    ],
    grandTotal: 21000000,
    status: "Ordered",
    notes: "Restock meja kantor cabang Bandung.",
  },
  {
    id: "3",
    poNumber: "PO-2026-003",
    date: "2026-06-20",
    supplierName: "PT Sinar Dunia Perkasa",
    warehouseName: "Gudang Utama Jakarta",
    items: [
      {
        sku: "SKU-OFC-105",
        name: "Kertas HVS A4 80gsm Sinar Dunia",
        quantity: 50,
        unitCost: 210000,
        totalCost: 10500000,
      },
    ],
    grandTotal: 10500000,
    status: "Received",
    notes: "Kebutuhan kertas cetak ATK kantor pusat.",
  },
];

const availableSuppliers = [
  "PT Synnex Metrodata Indonesia",
  "CV Jati Luhur Furniture",
  "PT Sinar Dunia Perkasa",
  "CV Packindo Lestari",
];

const availableWarehouses = [
  "Gudang Utama Jakarta",
  "Gudang Distribusi Bandung",
  "Gudang Transit Surabaya",
];

const availableProducts = [
  { sku: "SKU-ELC-001", name: "MacBook Pro M3 Max 16-inch", cost: 48000000 },
  { sku: "SKU-ELC-002", name: "iPhone 15 Pro Max 256GB Black Titanium", cost: 20500000 },
  { sku: "SKU-OFC-051", name: "Kursi Kerja Ergonomis Jaring", cost: 1200000 },
  { sku: "SKU-OFC-082", name: "Meja Kerja Minimalis Kayu Jati", cost: 2100000 },
  { sku: "SKU-OFC-105", name: "Kertas HVS A4 80gsm Sinar Dunia", cost: 210000 },
];

export default function PurchaseOrdersPage() {
  const [orders, setOrders] = useState<PurchaseOrder[]>(initialOrders);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<"All" | "Pending" | "Ordered" | "Received" | "Cancelled">("All");

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<"add" | "delete" | "view">("add");
  const [selectedOrder, setSelectedOrder] = useState<PurchaseOrder | null>(null);

  // Form states (Single item order for simplicity in mock UI)
  const [formData, setFormData] = useState({
    supplierName: availableSuppliers[0],
    warehouseName: availableWarehouses[0],
    sku: availableProducts[0].sku,
    quantity: 1,
    unitCost: availableProducts[0].cost,
    notes: "",
  });

  // Calculate statistics
  const totalOrders = orders.length;
  const grandTotalValue = orders
    .filter((o) => o.status !== "Cancelled")
    .reduce((acc, curr) => acc + curr.grandTotal, 0);

  const pendingCount = orders.filter((o) => o.status === "Pending").length;
  const receivedCount = orders.filter((o) => o.status === "Received").length;

  // Filtered list
  const filteredOrders = orders.filter((o) => {
    const matchesSearch =
      o.poNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.supplierName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.warehouseName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.notes.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = filterStatus === "All" || o.status === filterStatus;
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
      supplierName: availableSuppliers[0],
      warehouseName: availableWarehouses[0],
      sku: availableProducts[0].sku,
      quantity: 1,
      unitCost: availableProducts[0].cost,
      notes: "",
    });
    setModalType("add");
    setIsModalOpen(true);
  };

  const openDeleteModal = (o: PurchaseOrder) => {
    setSelectedOrder(o);
    setModalType("delete");
    setIsModalOpen(true);
  };

  const openViewModal = (o: PurchaseOrder) => {
    setSelectedOrder(o);
    setModalType("view");
    setIsModalOpen(true);
  };

  // Actions
  const handleApprovePO = (id: string) => {
    setOrders(
      orders.map((o) => (o.id === id ? { ...o, status: "Ordered" } : o))
    );
  };

  const handleReceivePO = (id: string) => {
    setOrders(
      orders.map((o) => (o.id === id ? { ...o, status: "Received" } : o))
    );
  };

  const handleCancelPO = (id: string) => {
    setOrders(
      orders.map((o) => (o.id === id ? { ...o, status: "Cancelled" } : o))
    );
  };

  // Submit handlers
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const prod = availableProducts.find((p) => p.sku === formData.sku);
    const prodName = prod ? prod.name : "Produk";
    const qty = Number(formData.quantity) || 1;
    const cost = Number(formData.unitCost) || 0;
    const total = qty * cost;

    const formatted: PurchaseOrder = {
      id: Date.now().toString(),
      poNumber: `PO-2026-${(orders.length + 1).toString().padStart(3, "0")}`,
      date: new Date().toISOString().split("T")[0],
      supplierName: formData.supplierName,
      warehouseName: formData.warehouseName,
      items: [
        {
          sku: formData.sku,
          name: prodName,
          quantity: qty,
          unitCost: cost,
          totalCost: total,
        },
      ],
      grandTotal: total,
      status: "Pending",
      notes: formData.notes,
    };

    setOrders([formatted, ...orders]);
    setIsModalOpen(false);
  };

  const handleDelete = () => {
    if (selectedOrder) {
      setOrders(orders.filter((o) => o.id !== selectedOrder.id));
      setIsModalOpen(false);
      setSelectedOrder(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold font-display text-gray-900">Purchase Orders (PO)</h1>
          <p className="text-sm text-gray-500 mt-1">
            Kelola pembuatan pesanan pembelian barang ke pemasok, ajukan approval pimpinan, serta verifikasi barang masuk gudang.
          </p>
        </div>
        <button
          onClick={openAddModal}
          className="btn btn-emerald bg-emerald-500 hover:bg-emerald-600 border-none text-white gap-2 flex items-center justify-center self-start sm:self-auto"
        >
          <Plus className="w-5 h-5" />
          Buat PO Baru
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Orders */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center shrink-0">
            <ShoppingBag className="w-6 h-6 text-gray-500" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-semibold block uppercase">Total Transaksi PO</span>
            <span className="text-2xl font-bold text-gray-900">{totalOrders} PO</span>
          </div>
        </div>

        {/* Total Purchase Value */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
            <DollarSign className="w-6 h-6 text-emerald-500" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-semibold block uppercase">Nilai Total Belanja</span>
            <span className="text-lg sm:text-xl font-bold text-gray-900">{formatRupiah(grandTotalValue)}</span>
          </div>
        </div>

        {/* Pending Card */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center shrink-0">
            <Clock className="w-6 h-6 text-amber-500" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-semibold block uppercase font-display">Menunggu Approval</span>
            <span className="text-2xl font-bold text-gray-900">{pendingCount} PO</span>
          </div>
        </div>

        {/* Received Card */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6 text-emerald-500" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-semibold block uppercase">Barang Diterima</span>
            <span className="text-2xl font-bold text-gray-900">{receivedCount} Selesai</span>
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
                placeholder="Cari No. PO, Supplier, Gudang..."
                className="input input-sm input-bordered w-full pl-9 h-10 bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Status Filter Tab Group */}
            <div className="join border border-gray-200 bg-white p-0.5 rounded-lg h-10">
              {(["All", "Pending", "Ordered", "Received", "Cancelled"] as const).map((status) => (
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
                    : status === "Pending"
                    ? "Pending"
                    : status === "Ordered"
                    ? "Dipesan"
                    : status === "Received"
                    ? "Diterima"
                    : "Batal"}
                </button>
              ))}
            </div>
          </div>
          <div className="text-xs text-gray-500 font-medium self-end md:self-auto">
            Menampilkan <span className="text-gray-900 font-semibold">{filteredOrders.length}</span> Pesanan PO
          </div>
        </div>

        {/* Table list */}
        <div className="overflow-x-auto">
          <table className="table table-md w-full min-w-[950px] whitespace-nowrap">
            <thead>
              <tr className="border-b border-gray-100 text-gray-500 bg-gray-50/40">
                <th className="font-semibold text-xs py-4 pl-6">NO. PO</th>
                <th className="font-semibold text-xs py-4">TANGGAL</th>
                <th className="font-semibold text-xs py-4">PEMASOK / VENDOR</th>
                <th className="font-semibold text-xs py-4">TUJUAN GUDANG</th>
                <th className="font-semibold text-xs py-4">TOTAL BELANJA</th>
                <th className="font-semibold text-xs py-4">STATUS ORDER</th>
                <th className="font-semibold text-xs py-4 pr-6 text-right">OPERASI PO & VERIFIKASI</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredOrders.length > 0 ? (
                filteredOrders.map((o) => (
                  <tr key={o.id} className="hover:bg-gray-50/70 transition-colors">
                    <td className="py-4 pl-6">
                      <span className="font-mono text-xs font-semibold text-gray-650 bg-gray-100 px-2.5 py-1 rounded">
                        {o.poNumber}
                      </span>
                    </td>
                    <td className="py-4 text-gray-600 text-sm">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-gray-400" />
                        <span>{o.date}</span>
                      </div>
                    </td>
                    <td className="py-4 font-semibold text-gray-900 text-sm">
                      {o.supplierName}
                    </td>
                    <td className="py-4 text-gray-700 text-sm">
                      <div className="flex items-center gap-1.5">
                        <Building className="w-4 h-4 text-gray-400" />
                        <span>{o.warehouseName}</span>
                      </div>
                    </td>
                    <td className="py-4 text-gray-900 text-sm font-bold">
                      {formatRupiah(o.grandTotal)}
                    </td>
                    <td className="py-4">
                      {o.status === "Received" ? (
                        <span className="inline-flex text-nowrap items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Barang Diterima
                        </span>
                      ) : o.status === "Ordered" ? (
                        <span className="inline-flex text-nowrap items-center gap-1 text-xs font-semibold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full">
                          <Package className="w-3.5 h-3.5" />
                          Dipesan (Transit)
                        </span>
                      ) : o.status === "Cancelled" ? (
                        <span className="inline-flex text-nowrap items-center gap-1 text-xs font-semibold text-gray-500 bg-gray-150 px-2.5 py-1 rounded-full">
                          <XCircle className="w-3.5 h-3.5 text-gray-400" />
                          Dibatalkan
                        </span>
                      ) : (
                        <span className="inline-flex text-nowrap items-center gap-1 text-xs font-semibold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full">
                          <Clock className="w-3.5 h-3.5" />
                          Pending Review
                        </span>
                      )}
                    </td>
                    <td className="py-4 pr-6 text-right">
                      <div className="flex justify-end items-center gap-1.5">
                        {/* Action buttons based on status */}
                        {o.status === "Pending" && (
                          <button
                            onClick={() => handleApprovePO(o.id)}
                            className="btn btn-sm btn-ghost text-blue-600 hover:bg-blue-50 font-semibold gap-1 py-1 px-2.5"
                          >
                            <ThumbsUp className="w-3.5 h-3.5" /> Setujui
                          </button>
                        )}
                        {o.status === "Ordered" && (
                          <button
                            onClick={() => handleReceivePO(o.id)}
                            className="btn btn-sm btn-ghost text-emerald-600 hover:bg-emerald-50 font-semibold gap-1 py-1 px-2.5"
                            title="Konfirmasi Barang Sampai"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" /> Terima Barang
                          </button>
                        )}
                        {o.status !== "Received" && o.status !== "Cancelled" && (
                          <button
                            onClick={() => handleCancelPO(o.id)}
                            className="btn btn-square btn-ghost btn-sm text-gray-400 hover:text-rose-600 hover:bg-rose-50"
                            title="Batalkan PO"
                          >
                            <XCircle className="w-4 h-4" />
                          </button>
                        )}
                        <button
                          onClick={() => openViewModal(o)}
                          className="btn btn-square btn-ghost btn-sm text-gray-500 hover:text-blue-600 hover:bg-blue-50"
                          title="Cetak/Lihat PO"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => openDeleteModal(o)}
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
                    Tidak ada transaksi Purchase Order (PO) yang cocok.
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

            {modalType === "view" && selectedOrder ? (
              // PO INVOICE PRINT VIEW MODAL
              <div className="space-y-6">
                <div className="text-center border-b border-gray-100 pb-4">
                  <h3 className="text-lg font-bold text-gray-900 font-display">PURCHASE ORDER (PO)</h3>
                  <span className="text-xs text-gray-400 block mt-1 uppercase font-semibold">
                    No: {selectedOrder.poNumber} | Tanggal: {selectedOrder.date}
                  </span>
                </div>

                {/* Company details */}
                <div className="grid grid-cols-2 gap-4 text-xs text-gray-650">
                  <div>
                    <span className="text-gray-400 block uppercase font-semibold">Dipesan Oleh (Pembeli)</span>
                    <span className="font-bold text-gray-800 block text-sm mt-0.5">PT Sinergi Nusantara Raya</span>
                    <span>Tujuan Pengiriman: {selectedOrder.warehouseName}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block uppercase font-semibold">Dipesan Kepada (Vendor)</span>
                    <span className="font-bold text-gray-800 block text-sm mt-0.5">{selectedOrder.supplierName}</span>
                    <span>Status PO: {selectedOrder.status}</span>
                  </div>
                </div>

                {/* Items Breakdown Table */}
                <div className="border border-gray-100 rounded-xl overflow-hidden mt-3">
                  <table className="table table-sm w-full text-xs">
                    <thead>
                      <tr className="bg-gray-50/50 text-gray-500 font-semibold border-b border-gray-100">
                        <th className="py-2.5 pl-4">SKU</th>
                        <th className="py-2.5">NAMA BARANG</th>
                        <th className="py-2.5 text-center">QTY</th>
                        <th className="py-2.5">HARGA SATUAN</th>
                        <th className="py-2.5 pr-4 text-right">TOTAL</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {selectedOrder.items.map((item, idx) => (
                        <tr key={idx} className="text-gray-850">
                          <td className="py-3 pl-4 font-mono">{item.sku}</td>
                          <td className="py-3 font-semibold">{item.name}</td>
                          <td className="py-3 text-center">{item.quantity} Unit</td>
                          <td className="py-3">{formatRupiah(item.unitCost)}</td>
                          <td className="py-3 pr-4 text-right font-bold">{formatRupiah(item.totalCost)}</td>
                        </tr>
                      ))}
                      <tr className="bg-emerald-50/40 text-emerald-800 font-bold text-sm">
                        <td colSpan={4} className="py-3 pl-4 text-right">Grand Total:</td>
                        <td className="py-3 pr-4 text-right">{formatRupiah(selectedOrder.grandTotal)}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* Notes */}
                <div className="text-xs space-y-1">
                  <span className="text-gray-400 block uppercase font-semibold">Catatan Keterangan PO</span>
                  <p className="text-gray-700 italic">"{selectedOrder.notes || "Tidak ada catatan."}"</p>
                </div>

                {/* Signatures */}
                <div className="flex justify-between items-end pt-8 text-[11px] text-gray-500">
                  <div className="text-center w-28">
                    <span>Pembuat PO,</span>
                    <div className="h-10"></div>
                    <span className="font-semibold text-gray-800 underline block">Staff Purchasing</span>
                  </div>
                  <div className="text-center w-28">
                    <span>Pimpinan/Manager,</span>
                    <div className="h-10"></div>
                    <span className="font-semibold text-gray-800 underline block">Aulia Rahman</span>
                  </div>
                </div>

                {/* Print button footer */}
                <div className="modal-action flex justify-end gap-2 pt-4 border-t border-gray-100">
                  <button
                    onClick={() => window.print()}
                    className="btn btn-sm btn-ghost text-gray-500 border border-gray-200 hover:bg-gray-50 gap-1.5"
                  >
                    <Printer className="w-4 h-4" /> Cetak PO / Invoice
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
                <h3 className="text-lg font-bold font-display text-gray-900">Buat Purchase Order Baru</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700">Pemasok / Vendor</span>
                    </label>
                    <select
                      className="select select-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.supplierName}
                      onChange={(e) => setFormData({ ...formData, supplierName: e.target.value })}
                    >
                      {availableSuppliers.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700">Gudang Penerima</span>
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
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold text-gray-700">Pilih Barang PO</span>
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
                        unitCost: prod ? prod.cost : 0,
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
                      <span className="label-text font-semibold text-gray-700">Jumlah Dipesan</span>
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
                      <span className="label-text font-semibold text-gray-700">Harga Satuan Beli (Rupiah)</span>
                    </label>
                    <input
                      type="number"
                      required
                      className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.unitCost}
                      onChange={(e) => setFormData({ ...formData, unitCost: Number(e.target.value) || 0 })}
                    />
                  </div>
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold text-gray-700">Catatan Pengadaan</span>
                  </label>
                  <textarea
                    required
                    placeholder="Tulis instruksi tambahan pengadaan barang..."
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
                    Buat Purchase Order
                  </button>
                </div>
              </form>
            ) : (
              // DELETE CONFIRMATION MODAL
              <div className="space-y-4">
                <h3 className="text-lg font-bold font-display text-gray-900">Konfirmasi Hapus</h3>
                <p className="text-sm text-gray-500">
                  Apakah Anda yakin ingin menghapus PO{" "}
                  <span className="font-semibold text-gray-800">{selectedOrder?.poNumber}</span>?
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
                    Hapus PO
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
