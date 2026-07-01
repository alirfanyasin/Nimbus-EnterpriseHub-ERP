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
  CreditCard,
  Printer,
  DollarSign,
  Clock,
  AlertTriangle,
  FileText,
} from "lucide-react";

interface InvoiceRecord {
  id: string;
  invoiceNo: string;
  poNumber: string;
  date: string;
  dueDate: string;
  supplierName: string;
  amount: number;
  paidAmount: number;
  status: "Paid" | "Unpaid" | "Partial" | "Overdue";
  notes: string;
}

const initialInvoices: InvoiceRecord[] = [
  {
    id: "1",
    invoiceNo: "INV-SPL-2601",
    poNumber: "PO-2026-003",
    date: "2026-06-20",
    dueDate: "2026-07-05",
    supplierName: "PT Sinar Dunia Perkasa",
    amount: 10500000,
    paidAmount: 10500000,
    status: "Paid",
    notes: "Pembayaran lunas via transfer Bank Mandiri.",
  },
  {
    id: "2",
    invoiceNo: "INV-SMI-4509",
    poNumber: "PO-2026-001",
    date: "2026-07-01",
    dueDate: "2026-07-31",
    supplierName: "PT Synnex Metrodata Indonesia",
    amount: 240000000,
    paidAmount: 0,
    status: "Unpaid",
    notes: "Term of Payment: Net 30.",
  },
  {
    id: "3",
    invoiceNo: "INV-JLF-8890",
    poNumber: "PO-2026-002",
    date: "2026-06-25",
    dueDate: "2026-07-10",
    supplierName: "CV Jati Luhur Furniture",
    amount: 21000000,
    paidAmount: 10000000,
    status: "Partial",
    notes: "Pembayaran termin 1 sebesar Rp 10.000.000.",
  },
  {
    id: "4",
    invoiceNo: "INV-SPL-2590",
    poNumber: "PO-2026-000",
    date: "2026-05-15",
    dueDate: "2026-06-15",
    supplierName: "PT Sinar Dunia Perkasa",
    amount: 4500000,
    paidAmount: 0,
    status: "Overdue",
    notes: "Menunggu persetujuan kas keluar dari Finance Director.",
  },
];

const availablePOs = [
  { poNumber: "PO-2026-001", supplier: "PT Synnex Metrodata Indonesia", amount: 240000000 },
  { poNumber: "PO-2026-002", supplier: "CV Jati Luhur Furniture", amount: 21000000 },
  { poNumber: "PO-2026-003", supplier: "PT Sinar Dunia Perkasa", amount: 10500000 },
];

export default function PurchasingInvoicesPage() {
  const [invoices, setInvoices] = useState<InvoiceRecord[]>(initialInvoices);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<"All" | "Paid" | "Unpaid" | "Partial" | "Overdue">("All");

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<"add" | "delete" | "view" | "pay">("add");
  const [selectedInvoice, setSelectedInvoice] = useState<InvoiceRecord | null>(null);

  // Form states
  const [formData, setFormData] = useState({
    invoiceNo: "",
    poNumber: availablePOs[0].poNumber,
    date: new Date().toISOString().split("T")[0],
    dueDate: new Date().toISOString().split("T")[0],
    notes: "",
  });

  const [paymentAmount, setPaymentAmount] = useState(0);

  // Calculate statistics
  const totalInvoiced = invoices.reduce((acc, curr) => acc + curr.amount, 0);
  const totalPaid = invoices.reduce((acc, curr) => acc + curr.paidAmount, 0);
  const totalUnpaid = totalInvoiced - totalPaid;
  const overdueCount = invoices.filter((inv) => inv.status === "Overdue").length;

  // Filtered list
  const filteredInvoices = invoices.filter((inv) => {
    const matchesSearch =
      inv.invoiceNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inv.poNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inv.supplierName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inv.notes.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = filterStatus === "All" || inv.status === filterStatus;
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
      invoiceNo: `INV-${new Date().getTime().toString().substring(10)}`,
      poNumber: availablePOs[0].poNumber,
      date: new Date().toISOString().split("T")[0],
      dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0], // Net 30 default
      notes: "",
    });
    setModalType("add");
    setIsModalOpen(true);
  };

  const openDeleteModal = (inv: InvoiceRecord) => {
    setSelectedInvoice(inv);
    setModalType("delete");
    setIsModalOpen(true);
  };

  const openViewModal = (inv: InvoiceRecord) => {
    setSelectedInvoice(inv);
    setModalType("view");
    setIsModalOpen(true);
  };

  const openPayModal = (inv: InvoiceRecord) => {
    setSelectedInvoice(inv);
    setPaymentAmount(inv.amount - inv.paidAmount);
    setModalType("pay");
    setIsModalOpen(true);
  };

  // Submit handlers
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const poRef = availablePOs.find((p) => p.poNumber === formData.poNumber);
    if (!poRef) return;

    const formatted: InvoiceRecord = {
      id: Date.now().toString(),
      invoiceNo: formData.invoiceNo,
      poNumber: formData.poNumber,
      date: formData.date,
      dueDate: formData.dueDate,
      supplierName: poRef.supplier,
      amount: poRef.amount,
      paidAmount: 0,
      status: "Unpaid",
      notes: formData.notes,
    };

    setInvoices([formatted, ...invoices]);
    setIsModalOpen(false);
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedInvoice) return;

    const newPaidAmount = selectedInvoice.paidAmount + Number(paymentAmount);
    let newStatus: "Paid" | "Partial" | "Unpaid" = "Unpaid";
    
    if (newPaidAmount >= selectedInvoice.amount) {
      newStatus = "Paid";
    } else if (newPaidAmount > 0) {
      newStatus = "Partial";
    }

    setInvoices(
      invoices.map((inv) =>
        inv.id === selectedInvoice.id
          ? {
              ...inv,
              paidAmount: Math.min(inv.amount, newPaidAmount),
              status: newStatus,
            }
          : inv
      )
    );
    setIsModalOpen(false);
  };

  const handleDelete = () => {
    if (selectedInvoice) {
      setInvoices(invoices.filter((inv) => inv.id !== selectedInvoice.id));
      setIsModalOpen(false);
      setSelectedInvoice(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold font-display text-gray-900">Purchasing Invoices (Faktur Pembelian)</h1>
          <p className="text-sm text-gray-500 mt-1">
            Kelola tagihan masuk (billing) dari vendor, pantau nominal yang belum terbayar, jatuh tempo, serta catat transaksi pembayaran.
          </p>
        </div>
        <button
          onClick={openAddModal}
          className="btn btn-emerald bg-emerald-500 hover:bg-emerald-600 border-none text-white gap-2 flex items-center justify-center self-start sm:self-auto"
        >
          <Plus className="w-5 h-5" />
          Catat Invoice Masuk
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Invoiced */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center shrink-0">
            <FileText className="w-6 h-6 text-gray-500" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-semibold block uppercase font-display">Total Tagihan</span>
            <span className="text-lg sm:text-xl font-bold text-gray-900">{formatRupiah(totalInvoiced)}</span>
          </div>
        </div>

        {/* Total Paid */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6 text-emerald-500" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-semibold block uppercase font-display">Total Dibayar</span>
            <span className="text-lg sm:text-xl font-bold text-emerald-650">{formatRupiah(totalPaid)}</span>
          </div>
        </div>

        {/* Total Outstanding */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center shrink-0">
            <Clock className="w-6 h-6 text-amber-500" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-semibold block uppercase font-display">Sisa Utang Dagang</span>
            <span className="text-lg sm:text-xl font-bold text-amber-650">{formatRupiah(totalUnpaid)}</span>
          </div>
        </div>

        {/* Overdue Card */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-12 h-12 rounded-xl bg-rose-50 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-6 h-6 text-rose-500" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-semibold block uppercase font-display">Jatuh Tempo</span>
            <span className="text-2xl font-bold text-rose-600">{overdueCount} Invoice</span>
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
                placeholder="Cari No. Invoice, Ref PO, Supplier..."
                className="input input-sm input-bordered w-full pl-9 h-10 bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Status Filter Tab Group */}
            <div className="join border border-gray-200 bg-white p-0.5 rounded-lg h-10">
              {(["All", "Paid", "Unpaid", "Partial", "Overdue"] as const).map((status) => (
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
                    : status === "Paid"
                    ? "Lunas"
                    : status === "Unpaid"
                    ? "Belum Bayar"
                    : status === "Partial"
                    ? "Sebagian"
                    : "Jatuh Tempo"}
                </button>
              ))}
            </div>
          </div>
          <div className="text-xs text-gray-500 font-medium self-end md:self-auto">
            Menampilkan <span className="text-gray-900 font-semibold">{filteredInvoices.length}</span> Invoice
          </div>
        </div>

        {/* Table list */}
        <div className="overflow-x-auto">
          <table className="table table-md w-full min-w-[950px] whitespace-nowrap">
            <thead>
              <tr className="border-b border-gray-100 text-gray-500 bg-gray-50/40">
                <th className="font-semibold text-xs py-4 pl-6">NO. INVOICE VENDOR</th>
                <th className="font-semibold text-xs py-4">REFERENSI PO</th>
                <th className="font-semibold text-xs py-4">PEMASOK / VENDOR</th>
                <th className="font-semibold text-xs py-4">TANGGAL MASUK / TEMPO</th>
                <th className="font-semibold text-xs py-4">TOTAL TAGIHAN</th>
                <th className="font-semibold text-xs py-4">JUMLAH DIBAYAR</th>
                <th className="font-semibold text-xs py-4">STATUS BAYAR</th>
                <th className="font-semibold text-xs py-4 pr-6 text-right">AKSI</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredInvoices.length > 0 ? (
                filteredInvoices.map((inv) => (
                  <tr key={inv.id} className="hover:bg-gray-50/70 transition-colors">
                    <td className="py-4 pl-6">
                      <span className="font-mono text-xs font-semibold text-gray-650 bg-gray-100 px-2.5 py-1 rounded">
                        {inv.invoiceNo}
                      </span>
                    </td>
                    <td className="py-4">
                      <span className="font-mono text-xs font-semibold text-blue-650 bg-blue-50 px-2 py-0.5 rounded">
                        {inv.poNumber}
                      </span>
                    </td>
                    <td className="py-4 font-semibold text-gray-900 text-sm">
                      {inv.supplierName}
                    </td>
                    <td className="py-4">
                      <div className="text-xs text-gray-600 space-y-0.5">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-gray-400" />
                          <span>Masuk: {inv.date}</span>
                        </div>
                        <div className="flex items-center gap-1 font-medium text-rose-600">
                          <Clock className="w-3.5 h-3.5 text-rose-450" />
                          <span>Tempo: {inv.dueDate}</span>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 text-gray-900 text-sm font-bold">
                      {formatRupiah(inv.amount)}
                    </td>
                    <td className="py-4 text-emerald-600 text-sm font-semibold">
                      {formatRupiah(inv.paidAmount)}
                    </td>
                    <td className="py-4">
                      {inv.status === "Paid" ? (
                        <span className="inline-flex text-nowrap items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Lunas
                        </span>
                      ) : inv.status === "Partial" ? (
                        <span className="inline-flex text-nowrap items-center gap-1 text-xs font-semibold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full">
                          <Clock className="w-3.5 h-3.5" />
                          Dibayar Sebagian
                        </span>
                      ) : inv.status === "Overdue" ? (
                        <span className="inline-flex text-nowrap items-center gap-1 text-xs font-semibold text-rose-700 bg-rose-50 px-2.5 py-1 rounded-full">
                          <AlertTriangle className="w-3.5 h-3.5" />
                          Jatuh Tempo
                        </span>
                      ) : (
                        <span className="inline-flex text-nowrap items-center gap-1 text-xs font-semibold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full">
                          <XCircle className="w-3.5 h-3.5 text-amber-500" />
                          Belum Dibayar
                        </span>
                      )}
                    </td>
                    <td className="py-4 pr-6 text-right">
                      <div className="flex justify-end items-center gap-1.5">
                        {inv.status !== "Paid" && (
                          <button
                            onClick={() => openPayModal(inv)}
                            className="btn btn-sm btn-ghost text-emerald-600 hover:bg-emerald-50 font-semibold gap-1 py-1 px-2.5"
                          >
                            <CreditCard className="w-3.5 h-3.5" /> Bayar
                          </button>
                        )}
                        <button
                          onClick={() => openViewModal(inv)}
                          className="btn btn-square btn-ghost btn-sm text-gray-500 hover:text-blue-600 hover:bg-blue-50"
                          title="Detail / Cetak Faktur"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => openDeleteModal(inv)}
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
                    Tidak ada transaksi invoice tagihan yang cocok.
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

            {modalType === "view" && selectedInvoice ? (
              // INVOICE PRINT VIEW MODAL
              <div className="space-y-6">
                <div className="text-center border-b border-gray-100 pb-4">
                  <h3 className="text-lg font-bold text-gray-900 font-display">FAKTUR / INVOICE PEMBELIAN</h3>
                  <span className="text-xs text-gray-400 block mt-1 uppercase font-semibold">
                    No. Faktur: {selectedInvoice.invoiceNo} | Ref PO: {selectedInvoice.poNumber}
                  </span>
                </div>

                {/* Company details */}
                <div className="grid grid-cols-2 gap-4 text-xs text-gray-650">
                  <div>
                    <span className="text-gray-400 block uppercase font-semibold">Ditagihkan Kepada</span>
                    <span className="font-bold text-gray-800 block text-sm mt-0.5">PT Sinergi Nusantara Raya</span>
                    <span>Noble House Lt. 32, Mega Kuningan</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block uppercase font-semibold">Penerbit Faktur (Vendor)</span>
                    <span className="font-bold text-gray-800 block text-sm mt-0.5">{selectedInvoice.supplierName}</span>
                    <span>Tgl Tagihan: {selectedInvoice.date} | Tempo: {selectedInvoice.dueDate}</span>
                  </div>
                </div>

                {/* Billing Summary */}
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between items-center py-1">
                    <span className="text-gray-600">Total Nominal Tagihan</span>
                    <span className="text-gray-900 font-bold">{formatRupiah(selectedInvoice.amount)}</span>
                  </div>
                  <div className="flex justify-between items-center py-1 text-emerald-600">
                    <span>Jumlah Telah Terbayar</span>
                    <span className="font-bold">- {formatRupiah(selectedInvoice.paidAmount)}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 bg-amber-50 px-3 rounded-lg font-bold text-amber-800">
                    <span>Sisa Tagihan (Utang)</span>
                    <span>{formatRupiah(selectedInvoice.amount - selectedInvoice.paidAmount)}</span>
                  </div>
                </div>

                {/* Notes */}
                <div className="text-xs space-y-1">
                  <span className="text-gray-400 block uppercase font-semibold">Keterangan / Memo</span>
                  <p className="text-gray-700 italic">"{selectedInvoice.notes || "Tidak ada catatan."}"</p>
                </div>

                {/* Signatures */}
                <div className="flex justify-between items-end pt-8 text-[11px] text-gray-500">
                  <div className="text-center w-28">
                    <span>Kasir/Finance,</span>
                    <div className="h-10"></div>
                    <span className="font-semibold text-gray-800 underline block">Staf Finansial</span>
                  </div>
                  <div className="text-center w-28">
                    <span>Finance Manager,</span>
                    <div className="h-10"></div>
                    <span className="font-semibold text-gray-800 underline block">Siti Rahma</span>
                  </div>
                </div>

                {/* Print button footer */}
                <div className="modal-action flex justify-end gap-2 pt-4 border-t border-gray-100">
                  <button
                    onClick={() => window.print()}
                    className="btn btn-sm btn-ghost text-gray-500 border border-gray-200 hover:bg-gray-50 gap-1.5"
                  >
                    <Printer className="w-4 h-4" /> Cetak Faktur / Kuitansi
                  </button>
                  <button
                    onClick={() => setIsModalOpen(false)}
                    className="btn btn-sm bg-emerald-500 hover:bg-emerald-600 text-white border-none"
                  >
                    Tutup
                  </button>
                </div>
              </div>
            ) : modalType === "pay" && selectedInvoice ? (
              // RECORD PAYMENT MODAL
              <form onSubmit={handlePaymentSubmit} className="space-y-4">
                <h3 className="text-lg font-bold font-display text-gray-900">Catat Pembayaran Invoice</h3>

                <div className="bg-gray-50 rounded-xl p-4 text-sm text-gray-650 space-y-1.5">
                  <div className="flex justify-between">
                    <span>No. Invoice:</span>
                    <span className="font-mono font-bold text-gray-950">{selectedInvoice.invoiceNo}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Total Tagihan:</span>
                    <span className="font-bold text-gray-950">{formatRupiah(selectedInvoice.amount)}</span>
                  </div>
                  <div className="flex justify-between text-emerald-600">
                    <span>Jumlah Terbayar:</span>
                    <span>{formatRupiah(selectedInvoice.paidAmount)}</span>
                  </div>
                  <div className="flex justify-between text-rose-600 font-bold border-t border-gray-200/60 pt-1.5">
                    <span>Sisa Tagihan:</span>
                    <span>{formatRupiah(selectedInvoice.amount - selectedInvoice.paidAmount)}</span>
                  </div>
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold text-gray-700">Nominal yang Dibayarkan</span>
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-3 flex items-center text-gray-400 font-semibold text-sm">Rp</span>
                    <input
                      type="number"
                      required
                      max={selectedInvoice.amount - selectedInvoice.paidAmount}
                      className="input input-bordered w-full pl-9 bg-white border-gray-200 text-gray-800 font-bold focus:outline-none focus:border-emerald-500"
                      value={paymentAmount || ""}
                      onChange={(e) => setPaymentAmount(Number(e.target.value) || 0)}
                    />
                  </div>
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
                    Simpan Transaksi Bayar
                  </button>
                </div>
              </form>
            ) : modalType === "add" ? (
              // ADD FORM MODAL
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-lg font-bold font-display text-gray-900">Catat Invoice Pemasok</h3>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold text-gray-700">Nomor Invoice Supplier</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: INV-SMI-1002"
                    className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                    value={formData.invoiceNo}
                    onChange={(e) => setFormData({ ...formData, invoiceNo: e.target.value.toUpperCase() })}
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold text-gray-700">Referensi PO Asal</span>
                  </label>
                  <select
                    className="select select-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                    value={formData.poNumber}
                    onChange={(e) => setFormData({ ...formData, poNumber: e.target.value })}
                  >
                    {availablePOs.map((p) => (
                      <option key={p.poNumber} value={p.poNumber}>
                        {p.poNumber} - {p.supplier} ({formatRupiah(p.amount)})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700 flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-gray-400" /> Tanggal Invoice
                      </span>
                    </label>
                    <input
                      type="date"
                      required
                      className="input input-bordered w-full bg-white border-gray-200 text-gray-850 focus:outline-none focus:border-emerald-500"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    />
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700 flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-gray-400" /> Tanggal Jatuh Tempo
                      </span>
                    </label>
                    <input
                      type="date"
                      required
                      className="input input-bordered w-full bg-white border-gray-200 text-gray-850 focus:outline-none focus:border-emerald-500"
                      value={formData.dueDate}
                      onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold text-gray-700">Keterangan Tambahan</span>
                  </label>
                  <textarea
                    required
                    placeholder="Tulis termin pembayaran atau informasi bank transfer..."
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
                    Simpan Faktur
                  </button>
                </div>
              </form>
            ) : (
              // DELETE CONFIRMATION MODAL
              <div className="space-y-4">
                <h3 className="text-lg font-bold font-display text-gray-900">Konfirmasi Hapus</h3>
                <p className="text-sm text-gray-500">
                  Apakah Anda yakin ingin menghapus invoice faktur{" "}
                  <span className="font-semibold text-gray-800">{selectedInvoice?.invoiceNo}</span>?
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
                    Hapus Faktur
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
