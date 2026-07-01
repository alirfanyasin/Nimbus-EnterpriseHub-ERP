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
  Users,
  MapPin,
  Phone,
  Mail,
  User,
  TrendingUp,
} from "lucide-react";

interface Customer {
  id: string;
  code: string;
  name: string;
  contactPerson: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  lifetimeValue: number; // total purchases by customer
  status: "Active" | "Inactive";
}

const initialCustomers: Customer[] = [
  {
    id: "1",
    code: "CUST-B2B-001",
    name: "PT Indofood Sukses Makmur Tbk",
    contactPerson: "Dian Saputra",
    phone: "+62 21 5795 8822",
    email: "procurement@indofood.co.id",
    address: "Sudirman Plaza, Indofood Tower Lt. 23",
    city: "Jakarta Selatan",
    lifetimeValue: 120000000,
    status: "Active",
  },
  {
    id: "2",
    code: "CUST-B2B-002",
    name: "PT Tokopedia",
    contactPerson: "Sarah Wijaya",
    phone: "+62 21 8064 7300",
    email: "finance@tokopedia.com",
    address: "Tokopedia Tower Lt. 52, Ciputra World 2",
    city: "Jakarta Selatan",
    lifetimeValue: 85000000,
    status: "Active",
  },
  {
    id: "3",
    code: "CUST-IND-003",
    name: "Budi Pratama",
    contactPerson: "Budi Pratama",
    phone: "+62 813 4455 6677",
    email: "budi.pratama@gmail.com",
    address: "Perumahan Taman Anggrek Blok C No. 5",
    city: "Tangerang",
    lifetimeValue: 12500000,
    status: "Active",
  },
  {
    id: "4",
    code: "CUST-B2B-004",
    name: "CV Global Niaga",
    contactPerson: "Roni Setiawan",
    phone: "+62 31 5566 7788",
    email: "globalniaga.cv@yahoo.com",
    address: "Ruko Gateway Blok A No. 10, Waru",
    city: "Sidoarjo",
    lifetimeValue: 0,
    status: "Inactive",
  },
];

export default function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>(initialCustomers);
  const [searchQuery, setSearchQuery] = useState("");

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<"add" | "edit" | "delete" | "view">("add");
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);

  // Form states
  const [formData, setFormData] = useState({
    code: "",
    name: "",
    contactPerson: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    lifetimeValue: 0,
    status: "Active" as "Active" | "Inactive",
  });

  // Calculate statistics
  const totalCustomers = customers.length;
  const activeCustomers = customers.filter((c) => c.status === "Active").length;
  
  const totalSalesVolume = customers.reduce(
    (acc, curr) => acc + curr.lifetimeValue,
    0
  );

  const averageLTV = customers.length > 0 ? totalSalesVolume / customers.length : 0;

  // Filtered list
  const filteredCustomers = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.contactPerson.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.city.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Format currency helper
  const formatRupiah = (num: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(num);
  };

  // Open modal helpers
  const openAddModal = () => {
    setFormData({
      code: `CUST-${new Date().getTime().toString().substring(10)}`,
      name: "",
      contactPerson: "",
      phone: "",
      email: "",
      address: "",
      city: "",
      lifetimeValue: 0,
      status: "Active",
    });
    setModalType("add");
    setIsModalOpen(true);
  };

  const openEditModal = (c: Customer) => {
    setSelectedCustomer(c);
    setFormData({
      code: c.code,
      name: c.name,
      contactPerson: c.contactPerson,
      phone: c.phone,
      email: c.email,
      address: c.address,
      city: c.city,
      lifetimeValue: c.lifetimeValue,
      status: c.status,
    });
    setModalType("edit");
    setIsModalOpen(true);
  };

  const openDeleteModal = (c: Customer) => {
    setSelectedCustomer(c);
    setModalType("delete");
    setIsModalOpen(true);
  };

  const openViewModal = (c: Customer) => {
    setSelectedCustomer(c);
    setModalType("view");
    setIsModalOpen(true);
  };

  // Submit handlers
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formatted: Customer = {
      id: modalType === "add" ? Date.now().toString() : selectedCustomer?.id || "",
      ...formData,
      lifetimeValue: Number(formData.lifetimeValue) || 0,
    };

    if (modalType === "add") {
      setCustomers([formatted, ...customers]);
    } else if (modalType === "edit" && selectedCustomer) {
      setCustomers(
        customers.map((c) => (c.id === selectedCustomer.id ? formatted : c))
      );
    }
    setIsModalOpen(false);
  };

  const handleDelete = () => {
    if (selectedCustomer) {
      setCustomers(customers.filter((c) => c.id !== selectedCustomer.id));
      setIsModalOpen(false);
      setSelectedCustomer(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold font-display text-gray-900">Customers (Pelanggan)</h1>
          <p className="text-sm text-gray-500 mt-1">
            Kelola data master pelanggan (B2B / B2C), informasi penanggung jawab, riwayat transaksi belanja (Lifetime Value), dan kontak pengiriman invoice.
          </p>
        </div>
        <button
          onClick={openAddModal}
          className="btn btn-emerald bg-emerald-500 hover:bg-emerald-600 border-none text-white gap-2 flex items-center justify-center self-start sm:self-auto"
        >
          <Plus className="w-5 h-5" />
          Tambah Pelanggan Baru
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Customers Card */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center shrink-0">
            <Users className="w-6 h-6 text-gray-500" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-semibold block uppercase">Total Pelanggan</span>
            <span className="text-2xl font-bold text-gray-900">{totalCustomers} Klien</span>
          </div>
        </div>

        {/* Active Customers Card */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6 text-emerald-500" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-semibold block uppercase">Pelanggan Aktif</span>
            <span className="text-2xl font-bold text-gray-900">{activeCustomers} Klien</span>
          </div>
        </div>

        {/* Total Sales Volume Card */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
            <TrendingUp className="w-6 h-6 text-blue-500" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-semibold block uppercase">Total Omzet Pelanggan</span>
            <span className="text-lg sm:text-xl font-bold text-gray-900">{formatRupiah(totalSalesVolume)}</span>
          </div>
        </div>

        {/* Average LTV Card */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
            <TrendingUp className="w-6 h-6 text-emerald-500" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-semibold block uppercase">Rata-rata Pendapatan</span>
            <span className="text-lg sm:text-xl font-bold text-gray-900">{formatRupiah(averageLTV)}</span>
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
              placeholder="Cari kode, nama pelanggan, kota, PIC..."
              className="input input-sm input-bordered w-full pl-9 h-10 bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="text-xs text-gray-500 font-medium self-end sm:self-auto">
            Menampilkan <span className="text-gray-900 font-semibold">{filteredCustomers.length}</span> Pelanggan
          </div>
        </div>

        {/* Table list */}
        <div className="overflow-x-auto">
          <table className="table table-md w-full min-w-[950px] whitespace-nowrap">
            <thead>
              <tr className="border-b border-gray-100 text-gray-500 bg-gray-50/40">
                <th className="font-semibold text-xs py-4 pl-6">KODE PELANGGAN</th>
                <th className="font-semibold text-xs py-4">NAMA PERUSAHAAN / INDIVIDU</th>
                <th className="font-semibold text-xs py-4">CONTACT PERSON (PIC)</th>
                <th className="font-semibold text-xs py-4">TELEPON</th>
                <th className="font-semibold text-xs py-4">EMAIL RESMI</th>
                <th className="font-semibold text-xs py-4">TOTAL BELANJA (LTV)</th>
                <th className="font-semibold text-xs py-4">STATUS</th>
                <th className="font-semibold text-xs py-4 pr-6 text-right">AKSI</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredCustomers.length > 0 ? (
                filteredCustomers.map((c) => (
                  <tr key={c.id} className="hover:bg-gray-50/70 transition-colors">
                    <td className="py-4 pl-6">
                      <span className="font-mono text-xs font-semibold text-gray-600 bg-gray-100 px-2.5 py-1 rounded">
                        {c.code}
                      </span>
                    </td>
                    <td className="py-4">
                      <div>
                        <span className="font-semibold text-gray-900 block text-sm">{c.name}</span>
                        <span className="text-xs text-gray-400 flex items-center gap-1 mt-0.5 max-w-sm truncate">
                          <MapPin className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                          {c.address} ({c.city})
                        </span>
                      </div>
                    </td>
                    <td className="py-4 font-medium text-gray-700 text-sm">
                      <div className="flex items-center gap-1.5">
                        <User className="w-4 h-4 text-gray-400" />
                        <span>{c.contactPerson}</span>
                      </div>
                    </td>
                    <td className="py-4 text-gray-800 text-sm">
                      <div className="flex items-center gap-1">
                        <Phone className="w-3.5 h-3.5 text-gray-400" />
                        <span>{c.phone}</span>
                      </div>
                    </td>
                    <td className="py-4 text-gray-650 text-sm">
                      <div className="flex items-center gap-1">
                        <Mail className="w-3.5 h-3.5 text-gray-400" />
                        <span>{c.email}</span>
                      </div>
                    </td>
                    <td className="py-4 text-gray-900 text-sm font-bold">
                      {formatRupiah(c.lifetimeValue)}
                    </td>
                    <td className="py-4">
                      {c.status === "Active" ? (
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
                          onClick={() => openViewModal(c)}
                          className="btn btn-square btn-ghost btn-sm text-gray-500 hover:text-blue-600 hover:bg-blue-50"
                          title="Detail Pelanggan"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => openEditModal(c)}
                          className="btn btn-square btn-ghost btn-sm text-gray-500 hover:text-emerald-600 hover:bg-emerald-50"
                          title="Edit"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => openDeleteModal(c)}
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
                    Tidak ada data pelanggan yang cocok dengan pencarian Anda.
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

            {modalType === "view" && selectedCustomer ? (
              // DETAIL VIEW MODAL
              <div className="space-y-5">
                <div className="flex items-center gap-3.5 border-b border-gray-100 pb-4">
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-700">
                    <Users className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">{selectedCustomer.name}</h3>
                    <span className="font-mono text-xs font-semibold text-gray-500 bg-gray-100 px-2.5 py-0.5 rounded mt-1 inline-block">
                      Kode Pelanggan: {selectedCustomer.code}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div className="space-y-1">
                    <span className="text-xs text-gray-400 block uppercase font-semibold">Penanggung Jawab (PIC)</span>
                    <span className="text-gray-800 font-semibold flex items-center gap-1.5">
                      <User className="w-4 h-4 text-gray-400" /> {selectedCustomer.contactPerson}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs text-gray-400 block uppercase font-semibold">No. Telepon PIC</span>
                    <span className="text-gray-800 font-semibold flex items-center gap-1.5">
                      <Phone className="w-4 h-4 text-gray-400" /> {selectedCustomer.phone}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs text-gray-400 block uppercase font-semibold">Alamat Email Resmi</span>
                    <span className="text-gray-800 font-semibold flex items-center gap-1.5">
                      <Mail className="w-4 h-4 text-gray-400" /> {selectedCustomer.email}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs text-gray-400 block uppercase font-semibold">Total Nilai Pembelian (LTV)</span>
                    <span className="text-emerald-700 font-bold text-base">{formatRupiah(selectedCustomer.lifetimeValue)}</span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs text-gray-400 block uppercase font-semibold">Kota Domisili</span>
                    <span className="text-gray-800 font-semibold">{selectedCustomer.city}</span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs text-gray-400 block uppercase font-semibold">Status Klien</span>
                    <div>
                      {selectedCustomer.status === "Active" ? (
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
                      {selectedCustomer.address} ({selectedCustomer.city})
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
                  {modalType === "add" ? "Tambah Pelanggan Baru" : "Edit Profil Pelanggan"}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700">Kode Pelanggan</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: CUST-B2B-001"
                      className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.code}
                      onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                    />
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700">Nama Perusahaan / Personal</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Nama lengkap pembeli"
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
                        <Mail className="w-3.5 h-3.5 text-gray-400" /> Email Resmi
                      </span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="Contoh: billing@tokopedia.com"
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
                      placeholder="Contoh: +62 813 xxx"
                      className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700 font-display">Kota Domisili</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: Sidoarjo"
                      className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700">Volume Belanja / LTV (Rp)</span>
                    </label>
                    <input
                      type="number"
                      required
                      min="0"
                      className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.lifetimeValue}
                      onChange={(e) => setFormData({ ...formData, lifetimeValue: Number(e.target.value) || 0 })}
                    />
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700">Status Keaktifan</span>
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
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold text-gray-700">Alamat Lengkap</span>
                  </label>
                  <textarea
                    required
                    placeholder="Tulis alamat kantor atau pengiriman invoice..."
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
                  Apakah Anda yakin ingin menghapus pelanggan{" "}
                  <span className="font-semibold text-gray-800">{selectedCustomer?.name} ({selectedCustomer?.code})</span>?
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
                    Hapus Pelanggan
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
