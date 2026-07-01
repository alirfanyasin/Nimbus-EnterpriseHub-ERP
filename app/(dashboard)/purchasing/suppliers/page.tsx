"use client";

import React, { useState } from "react";
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  Eye,
  CheckCircle2,
  XCircle,
  X,
  Truck,
  MapPin,
  Phone,
  Mail,
  User,
  CreditCard,
  Building,
} from "lucide-react";

interface Supplier {
  id: string;
  code: string;
  name: string;
  contactPerson: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  bankName: string;
  bankAccount: string;
  status: "Active" | "Inactive";
}

const initialSuppliers: Supplier[] = [
  {
    id: "1",
    code: "SPL-ELC-001",
    name: "PT Synnex Metrodata Indonesia",
    contactPerson: "Rian Hidayat",
    phone: "+62 21 2934 5800",
    email: "sales@synnexmetrodata.co.id",
    address: "Noble House Lt. 36, Mega Kuningan",
    city: "Jakarta Selatan",
    bankName: "BCA",
    bankAccount: "500-1122-334",
    status: "Active",
  },
  {
    id: "2",
    code: "SPL-FUR-002",
    name: "CV Jati Luhur Furniture",
    contactPerson: "Hendra Setiawan",
    phone: "+62 812 3456 7890",
    email: "info@jatiluhurfurniture.com",
    address: "Jl. Jepara Raya Kudus Km 7",
    city: "Jepara",
    bankName: "Mandiri",
    bankAccount: "135-00-145623-1",
    status: "Active",
  },
  {
    id: "3",
    code: "SPL-SUP-003",
    name: "PT Sinar Dunia Perkasa",
    contactPerson: "Melisa Putri",
    phone: "+62 21 5432 1098",
    email: "contact@sinardunia.co.id",
    address: "Kawasan Industri Jatake Blok C No. 5",
    city: "Tangerang",
    bankName: "BNI",
    bankAccount: "009-8765-432",
    status: "Active",
  },
  {
    id: "4",
    code: "SPL-PKG-004",
    name: "CV Packindo Lestari",
    contactPerson: "Aris Munandar",
    phone: "+62 31 8976 543",
    email: "packindo.lestari@gmail.com",
    address: "Jl. Industri Margomulyo Indah No. 12",
    city: "Surabaya",
    bankName: "BRI",
    bankAccount: "0123-01-002345-50-6",
    status: "Inactive",
  },
];

export default function SuppliersPage() {
  const [suppliers, setSuppliers] = useState<Supplier[]>(initialSuppliers);
  const [searchQuery, setSearchQuery] = useState("");

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<"add" | "edit" | "delete" | "view">("add");
  const [selectedSupplier, setSelectedSupplier] = useState<Supplier | null>(null);

  // Form states
  const [formData, setFormData] = useState({
    code: "",
    name: "",
    contactPerson: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    bankName: "BCA",
    bankAccount: "",
    status: "Active" as "Active" | "Inactive",
  });

  // Calculate statistics
  const totalSuppliers = suppliers.length;
  const activeSuppliers = suppliers.filter((s) => s.status === "Active").length;
  const inactiveSuppliers = suppliers.filter((s) => s.status === "Inactive").length;

  // Filtered list
  const filteredSuppliers = suppliers.filter(
    (s) =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.contactPerson.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.city.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Open modal helpers
  const openAddModal = () => {
    setFormData({
      code: `SPL-${new Date().getTime().toString().substring(10)}`,
      name: "",
      contactPerson: "",
      phone: "",
      email: "",
      address: "",
      city: "",
      bankName: "BCA",
      bankAccount: "",
      status: "Active",
    });
    setModalType("add");
    setIsModalOpen(true);
  };

  const openEditModal = (s: Supplier) => {
    setSelectedSupplier(s);
    setFormData({
      code: s.code,
      name: s.name,
      contactPerson: s.contactPerson,
      phone: s.phone,
      email: s.email,
      address: s.address,
      city: s.city,
      bankName: s.bankName,
      bankAccount: s.bankAccount,
      status: s.status,
    });
    setModalType("edit");
    setIsModalOpen(true);
  };

  const openDeleteModal = (s: Supplier) => {
    setSelectedSupplier(s);
    setModalType("delete");
    setIsModalOpen(true);
  };

  const openViewModal = (s: Supplier) => {
    setSelectedSupplier(s);
    setModalType("view");
    setIsModalOpen(true);
  };

  // Submit handlers
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formatted: Supplier = {
      id: modalType === "add" ? Date.now().toString() : selectedSupplier?.id || "",
      ...formData,
    };

    if (modalType === "add") {
      setSuppliers([formatted, ...suppliers]);
    } else if (modalType === "edit" && selectedSupplier) {
      setSuppliers(
        suppliers.map((s) => (s.id === selectedSupplier.id ? formatted : s))
      );
    }
    setIsModalOpen(false);
  };

  const handleDelete = () => {
    if (selectedSupplier) {
      setSuppliers(suppliers.filter((s) => s.id !== selectedSupplier.id));
      setIsModalOpen(false);
      setSelectedSupplier(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold font-display text-gray-900">Suppliers (Pemasok)</h1>
          <p className="text-sm text-gray-500 mt-1">
            Kelola daftar vendor pemasok barang, info kontak penanggung jawab, serta rekening bank untuk pembayaran tagihan PO.
          </p>
        </div>
        <button
          onClick={openAddModal}
          className="btn btn-emerald bg-emerald-500 hover:bg-emerald-600 border-none text-white gap-2 flex items-center justify-center self-start sm:self-auto"
        >
          <Plus className="w-5 h-5" />
          Tambah Supplier Baru
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Suppliers Card */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center shrink-0">
            <Truck className="w-6 h-6 text-gray-500" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-semibold block uppercase">Total Supplier</span>
            <span className="text-2xl font-bold text-gray-900">{totalSuppliers} Vendor</span>
          </div>
        </div>

        {/* Active Suppliers Card */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6 text-emerald-500" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-semibold block uppercase">Supplier Aktif</span>
            <span className="text-2xl font-bold text-gray-900">{activeSuppliers} Mitra</span>
          </div>
        </div>

        {/* Inactive Card */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-12 h-12 rounded-xl bg-rose-50 flex items-center justify-center shrink-0">
            <XCircle className="w-6 h-6 text-rose-500" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-semibold block uppercase">Mitra Non-aktif</span>
            <span className="text-2xl font-bold text-gray-900">{inactiveSuppliers} Vendor</span>
          </div>
        </div>

        {/* Purchases Volume Card */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
            <Building className="w-6 h-6 text-blue-500" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-semibold block uppercase">Transaksi PO</span>
            <span className="text-2xl font-bold text-gray-900">45 Transaksi</span>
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
              placeholder="Cari kode, nama supplier, kota, PIC..."
              className="input input-sm input-bordered w-full pl-9 h-10 bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="text-xs text-gray-500 font-medium self-end sm:self-auto">
            Menampilkan <span className="text-gray-900 font-semibold">{filteredSuppliers.length}</span> Supplier
          </div>
        </div>

        {/* Table list */}
        <div className="overflow-x-auto">
          <table className="table table-md w-full min-w-[950px] whitespace-nowrap">
            <thead>
              <tr className="border-b border-gray-100 text-gray-500 bg-gray-50/40">
                <th className="font-semibold text-xs py-4 pl-6">KODE VENDOR</th>
                <th className="font-semibold text-xs py-4">NAMA PERUSAHAAN & ALAMAT</th>
                <th className="font-semibold text-xs py-4">CONTACT PERSON (PIC)</th>
                <th className="font-semibold text-xs py-4">TELEPON VENDOR</th>
                <th className="font-semibold text-xs py-4">EMAIL</th>
                <th className="font-semibold text-xs py-4">BANK & REKENING</th>
                <th className="font-semibold text-xs py-4">STATUS</th>
                <th className="font-semibold text-xs py-4 pr-6 text-right">AKSI</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredSuppliers.length > 0 ? (
                filteredSuppliers.map((s) => (
                  <tr key={s.id} className="hover:bg-gray-50/70 transition-colors">
                    <td className="py-4 pl-6">
                      <span className="font-mono text-xs font-semibold text-gray-600 bg-gray-100 px-2.5 py-1 rounded">
                        {s.code}
                      </span>
                    </td>
                    <td className="py-4">
                      <div>
                        <span className="font-semibold text-gray-900 block text-sm">{s.name}</span>
                        <span className="text-xs text-gray-400 flex items-center gap-1 mt-0.5 max-w-sm truncate">
                          <MapPin className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                          {s.address} ({s.city})
                        </span>
                      </div>
                    </td>
                    <td className="py-4 font-medium text-gray-700 text-sm">
                      <div className="flex items-center gap-1.5">
                        <User className="w-4 h-4 text-gray-400" />
                        <span>{s.contactPerson}</span>
                      </div>
                    </td>
                    <td className="py-4 text-gray-800 text-sm">
                      <div className="flex items-center gap-1">
                        <Phone className="w-3.5 h-3.5 text-gray-400" />
                        <span>{s.phone}</span>
                      </div>
                    </td>
                    <td className="py-4 text-gray-600 text-sm">
                      <div className="flex items-center gap-1">
                        <Mail className="w-3.5 h-3.5 text-gray-400" />
                        <span>{s.email}</span>
                      </div>
                    </td>
                    <td className="py-4">
                      <div className="flex items-center gap-1.5 text-xs text-gray-700">
                        <CreditCard className="w-3.5 h-3.5 text-gray-400" />
                        <span>{s.bankName} - {s.bankAccount}</span>
                      </div>
                    </td>
                    <td className="py-4">
                      {s.status === "Active" ? (
                        <span className="inline-flex text-nowrap items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Aktif
                        </span>
                      ) : (
                        <span className="inline-flex text-nowrap items-center gap-1 text-xs font-semibold text-gray-600 bg-gray-100 px-2.5 py-1 rounded-full">
                          <XCircle className="w-3.5 h-3.5 text-gray-400" />
                          Non-aktif
                        </span>
                      )}
                    </td>
                    <td className="py-4 pr-6 text-right">
                      <div className="flex justify-end gap-1">
                        <button
                          onClick={() => openViewModal(s)}
                          className="btn btn-square btn-ghost btn-sm text-gray-500 hover:text-blue-600 hover:bg-blue-50"
                          title="Detail"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => openEditModal(s)}
                          className="btn btn-square btn-ghost btn-sm text-gray-500 hover:text-emerald-600 hover:bg-emerald-50"
                          title="Edit"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => openDeleteModal(s)}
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
                    Tidak ada data supplier yang cocok dengan pencarian Anda.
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

            {modalType === "view" && selectedSupplier ? (
              // DETAIL VIEW MODAL
              <div className="space-y-5">
                <div className="flex items-center gap-3.5 border-b border-gray-100 pb-4">
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-700">
                    <Truck className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">{selectedSupplier.name}</h3>
                    <span className="font-mono text-xs font-semibold text-gray-500 bg-gray-100 px-2.5 py-0.5 rounded mt-1 inline-block">
                      Kode Vendor: {selectedSupplier.code}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div className="space-y-1">
                    <span className="text-xs text-gray-400 block uppercase font-semibold">Penanggung Jawab (PIC)</span>
                    <span className="text-gray-800 font-semibold flex items-center gap-1.5">
                      <User className="w-4 h-4 text-gray-400" /> {selectedSupplier.contactPerson}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs text-gray-400 block uppercase font-semibold">No. Telepon PIC</span>
                    <span className="text-gray-800 font-semibold flex items-center gap-1.5">
                      <Phone className="w-4 h-4 text-gray-400" /> {selectedSupplier.phone}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs text-gray-400 block uppercase font-semibold">Alamat Email</span>
                    <span className="text-gray-800 font-semibold flex items-center gap-1.5">
                      <Mail className="w-4 h-4 text-gray-400" /> {selectedSupplier.email}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs text-gray-400 block uppercase font-semibold">Informasi Rekening Bank</span>
                    <span className="text-gray-800 font-semibold flex items-center gap-1.5">
                      <CreditCard className="w-4 h-4 text-gray-400" /> {selectedSupplier.bankName} - {selectedSupplier.bankAccount}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs text-gray-400 block uppercase font-semibold">Kota Asal</span>
                    <span className="text-gray-800 font-semibold">{selectedSupplier.city}</span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs text-gray-400 block uppercase font-semibold">Status Mitra</span>
                    <div>
                      {selectedSupplier.status === "Active" ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Aktif
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-gray-600 bg-gray-100 px-2.5 py-1 rounded-full">
                          <XCircle className="w-3.5 h-3.5 text-gray-400" /> Non-aktif
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="space-y-1 sm:col-span-2">
                    <span className="text-xs text-gray-400 block uppercase font-semibold">Alamat Kantor Lengkap</span>
                    <span className="text-gray-800 flex items-start gap-1.5 leading-relaxed">
                      <MapPin className="w-4.5 h-4.5 text-gray-400 mt-0.5 shrink-0" />
                      {selectedSupplier.address} ({selectedSupplier.city})
                    </span>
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
            ) : modalType !== "delete" ? (
              // ADD / EDIT FORM MODAL
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-lg font-bold font-display text-gray-900">
                  {modalType === "add" ? "Tambah Supplier Baru" : "Edit Supplier"}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700">Kode Vendor</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: SPL-ELC-001"
                      className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.code}
                      onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                    />
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700">Nama Perusahaan Vendor</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Nama PT / CV Vendor"
                      className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700">Contact Person (PIC)</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Nama penanggung jawab"
                      className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.contactPerson}
                      onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
                    />
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700 flex items-center gap-1">
                        <Mail className="w-3.5 h-3.5 text-gray-400" /> Email Vendor
                      </span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="Contoh: contact@vendor.com"
                      className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700 flex items-center gap-1">
                        <Phone className="w-3.5 h-3.5 text-gray-400" /> Telepon PIC
                      </span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: +62 812 xxx"
                      className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700 font-display">Kota Vendor</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: Surabaya"
                      className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700">Bank Transfer</span>
                    </label>
                    <select
                      className="select select-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.bankName}
                      onChange={(e) => setFormData({ ...formData, bankName: e.target.value })}
                    >
                      <option value="BCA">BCA (Bank Central Asia)</option>
                      <option value="Mandiri">Bank Mandiri</option>
                      <option value="BNI">BNI (Bank Negara Indonesia)</option>
                      <option value="BRI">BRI (Bank Rakyat Indonesia)</option>
                    </select>
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700">Nomor Rekening Bank</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: 500-xxxx-xx"
                      className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.bankAccount}
                      onChange={(e) => setFormData({ ...formData, bankAccount: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold text-gray-700">Status Mitra</span>
                  </label>
                  <select
                    className="select select-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                  >
                    <option value="Active">Aktif</option>
                    <option value="Inactive">Non-aktif</option>
                  </select>
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold text-gray-700">Alamat Kantor</span>
                  </label>
                  <textarea
                    required
                    placeholder="Tulis alamat operasional kantor vendor..."
                    rows={2}
                    className="textarea textarea-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500 text-sm"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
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
                    {modalType === "add" ? "Simpan" : "Simpan Perubahan"}
                  </button>
                </div>
              </form>
            ) : (
              // DELETE CONFIRMATION MODAL
              <div className="space-y-4">
                <h3 className="text-lg font-bold font-display text-gray-900">Konfirmasi Hapus</h3>
                <p className="text-sm text-gray-500">
                  Apakah Anda yakin ingin menghapus supplier{" "}
                  <span className="font-semibold text-gray-800">{selectedSupplier?.name} ({selectedSupplier?.code})</span>?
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
                    Hapus Supplier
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
