"use client";

import React, { useState } from "react";
import {
  Plus,
  Search,
  Eye,
  Trash2,
  CheckCircle2,
  X,
  Building,
  Calendar,
  CreditCard,
  Printer,
  DollarSign,
  FileCheck,
  Briefcase,
} from "lucide-react";

interface PaymentReceipt {
  id: string;
  receiptNo: string;
  paymentDate: string;
  invoiceNo: string;
  customerName: string;
  method: "Bank Transfer" | "Cash" | "Credit Card";
  amount: number;
  notes: string;
}

const initialPayments: PaymentReceipt[] = [
  {
    id: "1",
    receiptNo: "RCP-2026-001",
    paymentDate: "2026-06-20",
    invoiceNo: "INV-SLS-2601",
    customerName: "Budi Pratama",
    method: "Bank Transfer",
    amount: 23999000,
    notes: "Pembayaran lunas MacBook Pro M3 Tim Sales.",
  },
  {
    id: "2",
    receiptNo: "RCP-2026-002",
    paymentDate: "2026-06-28",
    invoiceNo: "INV-SLS-2603",
    customerName: "PT Indofood Sukses Makmur Tbk",
    method: "Bank Transfer",
    amount: 50000000,
    notes: "Cicilan termin 1 pengadaan laptop.",
  },
];

const availableInvoices = [
  { invoiceNo: "INV-SLS-2602", customer: "PT Tokopedia", outstanding: 43350000 },
  { invoiceNo: "INV-SLS-2603", customer: "PT Indofood Sukses Makmur Tbk", outstanding: 114997000 },
];

export default function SalesPaymentsPage() {
  const [payments, setPayments] = useState<PaymentReceipt[]>(initialPayments);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterMethod, setFilterMethod] = useState<"All" | "Bank Transfer" | "Cash" | "Credit Card">("All");

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<"add" | "delete" | "view">("add");
  const [selectedPayment, setSelectedPayment] = useState<PaymentReceipt | null>(null);

  // Form states
  const [formData, setFormData] = useState({
    invoiceNo: availableInvoices[0].invoiceNo,
    paymentDate: new Date().toISOString().split("T")[0],
    method: "Bank Transfer" as "Bank Transfer" | "Cash" | "Credit Card",
    amount: availableInvoices[0].outstanding,
    notes: "",
  });

  // Calculate statistics
  const totalAmount = payments.reduce((acc, curr) => acc + curr.amount, 0);
  const bankTransferTotal = payments
    .filter((p) => p.method === "Bank Transfer")
    .reduce((acc, curr) => acc + curr.amount, 0);
  
  const cashTotal = payments
    .filter((p) => p.method === "Cash")
    .reduce((acc, curr) => acc + curr.amount, 0);

  const transactionsCount = payments.length;

  // Filtered list
  const filteredPayments = payments.filter((p) => {
    const matchesSearch =
      p.receiptNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.invoiceNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.notes.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesMethod = filterMethod === "All" || p.method === filterMethod;
    return matchesSearch && matchesMethod;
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
    const defaultInv = availableInvoices[0];
    setFormData({
      invoiceNo: defaultInv.invoiceNo,
      paymentDate: new Date().toISOString().split("T")[0],
      method: "Bank Transfer",
      amount: defaultInv.outstanding,
      notes: "",
    });
    setModalType("add");
    setIsModalOpen(true);
  };

  const openDeleteModal = (p: PaymentReceipt) => {
    setSelectedPayment(p);
    setModalType("delete");
    setIsModalOpen(true);
  };

  const openViewModal = (p: PaymentReceipt) => {
    setSelectedPayment(p);
    setModalType("view");
    setIsModalOpen(true);
  };

  // Submit handlers
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const inv = availableInvoices.find((i) => i.invoiceNo === formData.invoiceNo);
    const customer = inv ? inv.customer : "Pelanggan";

    const formatted: PaymentReceipt = {
      id: Date.now().toString(),
      receiptNo: `RCP-2026-${(payments.length + 1).toString().padStart(3, "0")}`,
      paymentDate: formData.paymentDate,
      invoiceNo: formData.invoiceNo,
      customerName: customer,
      method: formData.method,
      amount: Number(formData.amount) || 0,
      notes: formData.notes,
    };

    setPayments([formatted, ...payments]);
    setIsModalOpen(false);
  };

  const handleDelete = () => {
    if (selectedPayment) {
      setPayments(payments.filter((p) => p.id !== selectedPayment.id));
      setIsModalOpen(false);
      setSelectedPayment(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold font-display text-gray-900">Payments (Penerimaan Kas)</h1>
          <p className="text-sm text-gray-500 mt-1">
            Kelola dan catat riwayat penerimaan kas masuk dari pelunasan invoice/piutang pelanggan, serta cetak bukti kuitansi resmi.
          </p>
        </div>
        <button
          onClick={openAddModal}
          className="btn btn-emerald bg-emerald-500 hover:bg-emerald-600 border-none text-white gap-2 flex items-center justify-center self-start sm:self-auto"
        >
          <Plus className="w-5 h-5" />
          Catat Pembayaran Masuk
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Payments */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
            <DollarSign className="w-6 h-6 text-emerald-500" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-semibold block uppercase font-display">Total Kas Diterima</span>
            <span className="text-lg sm:text-xl font-bold text-gray-900">{formatRupiah(totalAmount)}</span>
          </div>
        </div>

        {/* Bank Transfers */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
            <CreditCard className="w-6 h-6 text-blue-500" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-semibold block uppercase font-display">Transfer Bank</span>
            <span className="text-lg sm:text-xl font-bold text-blue-700">{formatRupiah(bankTransferTotal)}</span>
          </div>
        </div>

        {/* Cash Payments */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
            <FileCheck className="w-6 h-6 text-emerald-500" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-semibold block uppercase font-display">Pembayaran Tunai</span>
            <span className="text-lg sm:text-xl font-bold text-emerald-700">{formatRupiah(cashTotal)}</span>
          </div>
        </div>

        {/* Transactions Count */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center shrink-0">
            <Briefcase className="w-6 h-6 text-gray-500" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-semibold block uppercase font-display">Total Kuitansi</span>
            <span className="text-2xl font-bold text-gray-900">{transactionsCount} Kuitansi</span>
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
                placeholder="Cari No. Kuitansi, Ref Invoice, Pelanggan..."
                className="input input-sm input-bordered w-full pl-9 h-10 bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Method Filter Tab Group */}
            <div className="join border border-gray-200 bg-white p-0.5 rounded-lg h-10">
              {(["All", "Bank Transfer", "Cash", "Credit Card"] as const).map((method) => (
                <button
                  key={method}
                  onClick={() => setFilterMethod(method)}
                  className={`btn btn-xs join-item h-full px-3 border-none font-semibold ${
                    filterMethod === method
                      ? "bg-emerald-500 text-white hover:bg-emerald-600"
                      : "bg-transparent text-gray-500 hover:text-gray-900"
                  }`}
                >
                  {method === "All"
                    ? "Semua"
                    : method === "Bank Transfer"
                    ? "Transfer"
                    : method === "Cash"
                    ? "Tunai"
                    : "Kartu"}
                </button>
              ))}
            </div>
          </div>
          <div className="text-xs text-gray-500 font-medium self-end md:self-auto">
            Menampilkan <span className="text-gray-900 font-semibold">{filteredPayments.length}</span> Bukti Transaksi
          </div>
        </div>

        {/* Table list */}
        <div className="overflow-x-auto">
          <table className="table table-md w-full min-w-[950px] whitespace-nowrap">
            <thead>
              <tr className="border-b border-gray-100 text-gray-500 bg-gray-50/40">
                <th className="font-semibold text-xs py-4 pl-6">NO. KUITANSI (RCP)</th>
                <th className="font-semibold text-xs py-4">TANGGAL BAYAR</th>
                <th className="font-semibold text-xs py-4">REFERENSI INVOICE</th>
                <th className="font-semibold text-xs py-4">NAMA PELANGGAN</th>
                <th className="font-semibold text-xs py-4">METODE BAYAR</th>
                <th className="font-semibold text-xs py-4">NOMINAL DITERIMA</th>
                <th className="font-semibold text-xs py-4">KETERANGAN MEMO</th>
                <th className="font-semibold text-xs py-4 pr-6 text-right">AKSI</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredPayments.length > 0 ? (
                filteredPayments.map((p) => (
                  <tr key={p.id} className="hover:bg-gray-50/70 transition-colors">
                    <td className="py-4 pl-6">
                      <span className="font-mono text-xs font-semibold text-gray-650 bg-gray-100 px-2.5 py-1 rounded">
                        {p.receiptNo}
                      </span>
                    </td>
                    <td className="py-4 text-gray-600 text-sm">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-gray-400" />
                        <span>{p.paymentDate}</span>
                      </div>
                    </td>
                    <td className="py-4">
                      <span className="font-mono text-xs font-semibold text-blue-650 bg-blue-50 px-2 py-0.5 rounded">
                        {p.invoiceNo}
                      </span>
                    </td>
                    <td className="py-4 font-semibold text-gray-900 text-sm">
                      {p.customerName}
                    </td>
                    <td className="py-4">
                      {p.method === "Bank Transfer" ? (
                        <span className="inline-flex text-nowrap items-center gap-1 text-xs font-semibold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full">
                          <CreditCard className="w-3 h-3" />
                          Transfer Bank
                        </span>
                      ) : p.method === "Cash" ? (
                        <span className="inline-flex text-nowrap items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                          <FileCheck className="w-3 h-3" />
                          Tunai (Cash)
                        </span>
                      ) : (
                        <span className="inline-flex text-nowrap items-center gap-1 text-xs font-semibold text-purple-700 bg-purple-50 px-2.5 py-1 rounded-full">
                          <CreditCard className="w-3 h-3" />
                          Kartu Kredit
                        </span>
                      )}
                    </td>
                    <td className="py-4 text-emerald-750 text-sm font-bold">
                      +{formatRupiah(p.amount)}
                    </td>
                    <td className="py-4 text-xs text-gray-500">
                      <span className="block max-w-xs truncate" title={p.notes}>
                        {p.notes}
                      </span>
                    </td>
                    <td className="py-4 pr-6 text-right">
                      <div className="flex justify-end gap-1">
                        <button
                          onClick={() => openViewModal(p)}
                          className="btn btn-square btn-ghost btn-sm text-gray-500 hover:text-blue-600 hover:bg-blue-50"
                          title="Cetak Kuitansi"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => openDeleteModal(p)}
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
                    Tidak ada bukti penerimaan kas (RCP) yang cocok.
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

            {modalType === "view" && selectedPayment ? (
              // KUITANSI PRINT VIEW MODAL
              <div className="space-y-6">
                <div className="text-center border-b border-gray-100 pb-4">
                  <h3 className="text-lg font-bold text-gray-900 font-display">KUITANSI PENERIMAAN KAS</h3>
                  <span className="text-xs text-gray-400 block mt-1 uppercase font-semibold">
                    No. Kuitansi: {selectedPayment.receiptNo} | Tanggal Bayar: {selectedPayment.paymentDate}
                  </span>
                </div>

                {/* Company details */}
                <div className="grid grid-cols-2 gap-4 text-xs text-gray-655">
                  <div>
                    <span className="text-gray-400 block uppercase font-semibold">Telah Diterima Oleh</span>
                    <span className="font-bold text-gray-800 block text-sm mt-0.5">PT Sinergi Nusantara Raya</span>
                    <span>Noble House Lt. 32, Mega Kuningan, Jakarta Selatan</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block uppercase font-semibold">Telah Diterima Dari</span>
                    <span className="font-bold text-gray-800 block text-sm mt-0.5">{selectedPayment.customerName}</span>
                    <span>Ref Invoice: {selectedPayment.invoiceNo}</span>
                  </div>
                </div>

                {/* Amount breakdown */}
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between items-center py-2 bg-emerald-50 px-3 rounded-lg font-bold text-emerald-800 text-base">
                    <span>Jumlah Nominal Uang</span>
                    <span>{formatRupiah(selectedPayment.amount)}</span>
                  </div>
                  <div className="flex justify-between items-center py-1 text-xs text-gray-600">
                    <span>Metode Penerimaan</span>
                    <span className="font-semibold">{selectedPayment.method}</span>
                  </div>
                </div>

                {/* Notes */}
                <div className="text-xs space-y-1">
                  <span className="text-gray-400 block uppercase font-semibold">Keterangan / Terbilang</span>
                  <p className="text-gray-700 italic">"Pembayaran angsuran tagihan piutang resmi."</p>
                </div>

                {/* Signatures */}
                <div className="flex justify-between items-end pt-8 text-[11px] text-gray-500">
                  <div className="text-center w-28">
                    <span>Penyetor/Klien,</span>
                    <div className="h-10"></div>
                    <span className="font-semibold text-gray-800 underline block">{selectedPayment.customerName}</span>
                  </div>
                  <div className="text-center w-28">
                    <span>Penerima Kasir,</span>
                    <div className="h-10"></div>
                    <span className="font-semibold text-gray-800 underline block">Staf Finansial</span>
                  </div>
                </div>

                {/* Print button footer */}
                <div className="modal-action flex justify-end gap-2 pt-4 border-t border-gray-100">
                  <button
                    onClick={() => window.print()}
                    className="btn btn-sm btn-ghost text-gray-500 border border-gray-200 hover:bg-gray-50 gap-1.5"
                  >
                    <Printer className="w-4 h-4" /> Cetak Kuitansi (Receipt)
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
                <h3 className="text-lg font-bold font-display text-gray-900">Catat Pembayaran Masuk</h3>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold text-gray-700">Pilih Invoice Target</span>
                  </label>
                  <select
                    className="select select-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                    value={formData.invoiceNo}
                    onChange={(e) => {
                      const selected = e.target.value;
                      const inv = availableInvoices.find((i) => i.invoiceNo === selected);
                      setFormData({
                        ...formData,
                        invoiceNo: selected,
                        amount: inv ? inv.outstanding : 0,
                      });
                    }}
                  >
                    {availableInvoices.map((i) => (
                      <option key={i.invoiceNo} value={i.invoiceNo}>
                        {i.invoiceNo} - {i.customer} ({formatRupiah(i.outstanding)})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700 flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-gray-400" /> Tanggal Pembayaran
                      </span>
                    </label>
                    <input
                      type="date"
                      required
                      className="input input-bordered w-full bg-white border-gray-200 text-gray-850 focus:outline-none focus:border-emerald-500"
                      value={formData.paymentDate}
                      onChange={(e) => setFormData({ ...formData, paymentDate: e.target.value })}
                    />
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700">Metode Bayar</span>
                    </label>
                    <select
                      className="select select-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.method}
                      onChange={(e) => setFormData({ ...formData, method: e.target.value as any })}
                    >
                      <option value="Bank Transfer">Transfer Bank</option>
                      <option value="Cash">Tunai (Cash)</option>
                      <option value="Credit Card">Kartu Kredit</option>
                    </select>
                  </div>
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold text-gray-700">Jumlah Kas Masuk (Rupiah)</span>
                  </label>
                  <input
                    type="number"
                    required
                    min="1"
                    className="input input-bordered w-full bg-white border-gray-200 text-gray-800 font-bold focus:outline-none focus:border-emerald-500"
                    value={formData.amount}
                    onChange={(e) => setFormData({ ...formData, amount: Number(e.target.value) || 0 })}
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold text-gray-700">Catatan / Memo Kuitansi</span>
                  </label>
                  <textarea
                    required
                    placeholder="Contoh: Transfer Bank BCA Rekening Perusahaan..."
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
                    Cetak & Rekam Kuitansi
                  </button>
                </div>
              </form>
            ) : (
              // DELETE CONFIRMATION MODAL
              <div className="space-y-4">
                <h3 className="text-lg font-bold font-display text-gray-900">Konfirmasi Hapus</h3>
                <p className="text-sm text-gray-500">
                  Apakah Anda yakin ingin menghapus bukti kuitansi kas masuk{" "}
                  <span className="font-semibold text-gray-800">{selectedPayment?.receiptNo}</span>?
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
                    Hapus Kuitansi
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
