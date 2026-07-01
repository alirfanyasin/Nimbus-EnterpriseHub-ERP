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
  Truck,
  DollarSign,
  Clock,
} from "lucide-react";

interface SOItem {
  sku: string;
  name: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

interface SalesOrder {
  id: string;
  soNumber: string;
  date: string;
  customerName: string;
  shippingAddress: string;
  items: SOItem[];
  grandTotal: number;
  status: "Pending" | "Processing" | "Shipped" | "Cancelled";
  notes: string;
}

const initialOrders: SalesOrder[] = [
  {
    id: "1",
    soNumber: "SO-2026-001",
    date: "2026-07-01",
    customerName: "PT Tokopedia",
    shippingAddress: "Tokopedia Tower Lt. 52, Ciputra World 2, Jakarta Selatan",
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
    status: "Pending",
    notes: "Pengiriman via ekspedisi rekanan internal perusahaan.",
  },
  {
    id: "2",
    soNumber: "SO-2026-002",
    date: "2026-06-28",
    customerName: "PT Indofood Sukses Makmur Tbk",
    shippingAddress: "Sudirman Plaza, Indofood Tower Lt. 23, Jakarta Selatan",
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
    status: "Processing",
    notes: "Barang sedang dikemas di gudang utama Pulogadung.",
  },
  {
    id: "3",
    soNumber: "SO-2026-003",
    date: "2026-06-20",
    customerName: "Budi Pratama",
    shippingAddress: "Perumahan Taman Anggrek Blok C No. 5, Tangerang",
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
    status: "Shipped",
    notes: "Barang telah diterima oleh pembeli. Resi JNE: JNE990234125.",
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

export default function SalesOrdersPage() {
  const [orders, setOrders] = useState<SalesOrder[]>(initialOrders);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<"All" | "Pending" | "Processing" | "Shipped" | "Cancelled">("All");

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<"add" | "delete" | "view">("add");
  const [selectedOrder, setSelectedOrder] = useState<SalesOrder | null>(null);

  // Form states (Single item order for simplicity in mock UI)
  const [formData, setFormData] = useState({
    customerName: availableCustomers[0],
    sku: availableProducts[0].sku,
    quantity: 1,
    unitPrice: availableProducts[0].price,
    shippingAddress: "",
    notes: "",
  });

  // Calculate statistics
  const totalOrders = orders.length;
  const grandTotalValue = orders
    .filter((o) => o.status !== "Cancelled")
    .reduce((acc, curr) => acc + curr.grandTotal, 0);

  const pendingCount = orders.filter((o) => o.status === "Pending").length;
  const shippedCount = orders.filter((o) => o.status === "Shipped").length;

  // Filtered list
  const filteredOrders = orders.filter((o) => {
    const matchesSearch =
      o.soNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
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
      customerName: availableCustomers[0],
      sku: availableProducts[0].sku,
      quantity: 1,
      unitPrice: availableProducts[0].price,
      shippingAddress: "",
      notes: "",
    });
    setModalType("add");
    setIsModalOpen(true);
  };

  const openDeleteModal = (o: SalesOrder) => {
    setSelectedOrder(o);
    setModalType("delete");
    setIsModalOpen(true);
  };

  const openViewModal = (o: SalesOrder) => {
    setSelectedOrder(o);
    setModalType("view");
    setIsModalOpen(true);
  };

  // Actions
  const handleProcessSO = (id: string) => {
    setOrders(
      orders.map((o) => (o.id === id ? { ...o, status: "Processing" } : o))
    );
  };

  const handleShipSO = (id: string) => {
    setOrders(
      orders.map((o) => (o.id === id ? { ...o, status: "Shipped" } : o))
    );
  };

  const handleCancelSO = (id: string) => {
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
    const price = Number(formData.unitPrice) || 0;
    const total = qty * price;

    const formatted: SalesOrder = {
      id: Date.now().toString(),
      soNumber: `SO-2026-${(orders.length + 1).toString().padStart(3, "0")}`,
      date: new Date().toISOString().split("T")[0],
      customerName: formData.customerName,
      shippingAddress: formData.shippingAddress,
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
          <h1 className="text-2xl font-bold font-display text-gray-900">Sales Orders (SO)</h1>
          <p className="text-sm text-gray-500 mt-1">
            Kelola pembuatan dokumen pesanan penjualan resmi, konfirmasi pemrosesan kemas barang, dan pemantauan pengiriman logistik ke pelanggan.
          </p>
        </div>
        <button
          onClick={openAddModal}
          className="btn btn-emerald bg-emerald-500 hover:bg-emerald-600 border-none text-white gap-2 flex items-center justify-center self-start sm:self-auto"
        >
          <Plus className="w-5 h-5" />
          Buat SO Baru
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
            <span className="text-xs text-gray-400 font-semibold block uppercase">Total Transaksi SO</span>
            <span className="text-2xl font-bold text-gray-900">{totalOrders} Order</span>
          </div>
        </div>

        {/* Total Sales Value */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
            <DollarSign className="w-6 h-6 text-emerald-500" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-semibold block uppercase">Total Penjualan Aktif</span>
            <span className="text-lg sm:text-xl font-bold text-gray-900">{formatRupiah(grandTotalValue)}</span>
          </div>
        </div>

        {/* Pending Card */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center shrink-0">
            <Clock className="w-6 h-6 text-amber-500" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-semibold block uppercase font-display">Menunggu Dikemas</span>
            <span className="text-2xl font-bold text-gray-900">{pendingCount} Order</span>
          </div>
        </div>

        {/* Shipped Card */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
            <Truck className="w-6 h-6 text-emerald-500" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-semibold block uppercase">Pesanan Dikirim</span>
            <span className="text-2xl font-bold text-gray-900">{shippedCount} Terkirim</span>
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
                placeholder="Cari No. SO, Customer, Alamat..."
                className="input input-sm input-bordered w-full pl-9 h-10 bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Status Filter Tab Group */}
            <div className="join border border-gray-200 bg-white p-0.5 rounded-lg h-10">
              {(["All", "Pending", "Processing", "Shipped", "Cancelled"] as const).map((status) => (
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
                    ? "Menunggu"
                    : status === "Processing"
                    ? "Kemas"
                    : status === "Shipped"
                    ? "Kirim"
                    : "Batal"}
                </button>
              ))}
            </div>
          </div>
          <div className="text-xs text-gray-500 font-medium self-end md:self-auto">
            Menampilkan <span className="text-gray-900 font-semibold">{filteredOrders.length}</span> Pesanan SO
          </div>
        </div>

        {/* Table list */}
        <div className="overflow-x-auto">
          <table className="table table-md w-full min-w-[950px] whitespace-nowrap">
            <thead>
              <tr className="border-b border-gray-100 text-gray-500 bg-gray-50/40">
                <th className="font-semibold text-xs py-4 pl-6">NO. SO</th>
                <th className="font-semibold text-xs py-4">TANGGAL</th>
                <th className="font-semibold text-xs py-4">PELANGGAN (CUST)</th>
                <th className="font-semibold text-xs py-4">ALAMAT PENGIRIMAN</th>
                <th className="font-semibold text-xs py-4">TOTAL PENJUALAN</th>
                <th className="font-semibold text-xs py-4">STATUS ORDER</th>
                <th className="font-semibold text-xs py-4 pr-6 text-right">OPERASI SO & LOGISTIK</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredOrders.length > 0 ? (
                filteredOrders.map((o) => (
                  <tr key={o.id} className="hover:bg-gray-50/70 transition-colors">
                    <td className="py-4 pl-6">
                      <span className="font-mono text-xs font-semibold text-gray-650 bg-gray-100 px-2.5 py-1 rounded">
                        {o.soNumber}
                      </span>
                    </td>
                    <td className="py-4 text-gray-600 text-sm">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-gray-400" />
                        <span>{o.date}</span>
                      </div>
                    </td>
                    <td className="py-4 font-semibold text-gray-900 text-sm">
                      {o.customerName}
                    </td>
                    <td className="py-4 text-gray-705 text-xs">
                      <span className="block max-w-xs truncate" title={o.shippingAddress}>
                        {o.shippingAddress}
                      </span>
                    </td>
                    <td className="py-4 text-gray-900 text-sm font-bold">
                      {formatRupiah(o.grandTotal)}
                    </td>
                    <td className="py-4">
                      {o.status === "Shipped" ? (
                        <span className="inline-flex text-nowrap items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Barang Dikirim
                        </span>
                      ) : o.status === "Processing" ? (
                        <span className="inline-flex text-nowrap items-center gap-1 text-xs font-semibold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full">
                          <Building className="w-3.5 h-3.5" />
                          Diproses / Kemas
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
                            onClick={() => handleProcessSO(o.id)}
                            className="btn btn-sm btn-ghost text-blue-600 hover:bg-blue-50 font-semibold gap-1 py-1 px-2.5"
                          >
                            <ThumbsUp className="w-3.5 h-3.5" /> Proses SO
                          </button>
                        )}
                        {o.status === "Processing" && (
                          <button
                            onClick={() => handleShipSO(o.id)}
                            className="btn btn-sm btn-ghost text-emerald-600 hover:bg-emerald-50 font-semibold gap-1 py-1 px-2.5"
                            title="Kirim Barang"
                          >
                            <Truck className="w-3.5 h-3.5" /> Kirim Barang
                          </button>
                        )}
                        {o.status !== "Shipped" && o.status !== "Cancelled" && (
                          <button
                            onClick={() => handleCancelSO(o.id)}
                            className="btn btn-square btn-ghost btn-sm text-gray-400 hover:text-rose-600 hover:bg-rose-50"
                            title="Batalkan SO"
                          >
                            <XCircle className="w-4 h-4" />
                          </button>
                        )}
                        <button
                          onClick={() => openViewModal(o)}
                          className="btn btn-square btn-ghost btn-sm text-gray-500 hover:text-blue-600 hover:bg-blue-50"
                          title="Cetak/Lihat SO"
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
                    Tidak ada transaksi Sales Order (SO) yang cocok.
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
              // SO INVOICE PRINT VIEW MODAL
              <div className="space-y-6">
                <div className="text-center border-b border-gray-100 pb-4">
                  <h3 className="text-lg font-bold text-gray-900 font-display">SALES ORDER (SO)</h3>
                  <span className="text-xs text-gray-400 block mt-1 uppercase font-semibold">
                    No: {selectedOrder.soNumber} | Tanggal Order: {selectedOrder.date}
                  </span>
                </div>

                {/* Company details */}
                <div className="grid grid-cols-2 gap-4 text-xs text-gray-650">
                  <div>
                    <span className="text-gray-400 block uppercase font-semibold">Penjual (Penerbit SO)</span>
                    <span className="font-bold text-gray-800 block text-sm mt-0.5">PT Sinergi Nusantara Raya</span>
                    <span>Noble House Lt. 32, Mega Kuningan, Jakarta Selatan</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block uppercase font-semibold">Dikirim Kepada (Pelanggan)</span>
                    <span className="font-bold text-gray-800 block text-sm mt-0.5">{selectedOrder.customerName}</span>
                    <span>Alamat: {selectedOrder.shippingAddress}</span>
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
                        <th className="py-2.5">HARGA UNIT</th>
                        <th className="py-2.5 pr-4 text-right">TOTAL</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {selectedOrder.items.map((item, idx) => (
                        <tr key={idx} className="text-gray-850">
                          <td className="py-3 pl-4 font-mono">{item.sku}</td>
                          <td className="py-3 font-semibold">{item.name}</td>
                          <td className="py-3 text-center">{item.quantity} Unit</td>
                          <td className="py-3">{formatRupiah(item.unitPrice)}</td>
                          <td className="py-3 pr-4 text-right font-bold">{formatRupiah(item.totalPrice)}</td>
                        </tr>
                      ))}
                      <tr className="bg-emerald-50/40 text-emerald-800 font-bold text-sm">
                        <td colSpan={4} className="py-3 pl-4 text-right">Grand Total Penjualan:</td>
                        <td className="py-3 pr-4 text-right">{formatRupiah(selectedOrder.grandTotal)}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* Notes */}
                <div className="text-xs space-y-1">
                  <span className="text-gray-400 block uppercase font-semibold">Catatan Pengiriman SO</span>
                  <p className="text-gray-707 italic">"{selectedOrder.notes || "Tidak ada catatan."}"</p>
                </div>

                {/* Signatures */}
                <div className="flex justify-between items-end pt-8 text-[11px] text-gray-500">
                  <div className="text-center w-28">
                    <span>Pembuat SO,</span>
                    <div className="h-10"></div>
                    <span className="font-semibold text-gray-800 underline block">Sales Admin</span>
                  </div>
                  <div className="text-center w-28">
                    <span>Manager Gudang,</span>
                    <div className="h-10"></div>
                    <span className="font-semibold text-gray-800 underline block">Joko Susilo</span>
                  </div>
                </div>

                {/* Print button footer */}
                <div className="modal-action flex justify-end gap-2 pt-4 border-t border-gray-100">
                  <button
                    onClick={() => window.print()}
                    className="btn btn-sm btn-ghost text-gray-500 border border-gray-200 hover:bg-gray-50 gap-1.5"
                  >
                    <Printer className="w-4 h-4" /> Cetak SO / Slip Pengiriman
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
                <h3 className="text-lg font-bold font-display text-gray-900">Buat Sales Order Baru</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700">Pelanggan (Customer)</span>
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
                      <span className="label-text font-semibold text-gray-700 font-display">Pilih Barang SO</span>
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
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700">Jumlah Order</span>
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
                    <span className="label-text font-semibold text-gray-700">Alamat Pengiriman Cargo</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Nama jalan, nomor gudang penerima klien..."
                    className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                    value={formData.shippingAddress}
                    onChange={(e) => setFormData({ ...formData, shippingAddress: e.target.value })}
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold text-gray-700">Instruksi Kurir / Catatan SO</span>
                  </label>
                  <textarea
                    required
                    placeholder="Tulis instruksi tambahan pengiriman barang..."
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
                    Buat Sales Order
                  </button>
                </div>
              </form>
            ) : (
              // DELETE CONFIRMATION MODAL
              <div className="space-y-4">
                <h3 className="text-lg font-bold font-display text-gray-900">Konfirmasi Hapus</h3>
                <p className="text-sm text-gray-500">
                  Apakah Anda yakin ingin menghapus SO{" "}
                  <span className="font-semibold text-gray-800">{selectedOrder?.soNumber}</span>?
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
                    Hapus SO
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
