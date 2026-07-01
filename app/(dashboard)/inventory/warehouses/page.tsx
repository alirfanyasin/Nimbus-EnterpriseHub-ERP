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
  Warehouse,
  MapPin,
  Phone,
  User,
  Gauge,
  Layers,
} from "lucide-react";

interface WarehouseItem {
  id: string;
  code: string;
  name: string;
  manager: string;
  phone: string;
  address: string;
  city: string;
  capacity: number; // in cubic meters (m³)
  occupancy: number; // percentage filled
  status: "Active" | "Inactive";
}

const initialWarehouses: WarehouseItem[] = [
  {
    id: "1",
    code: "WH-JKT-01",
    name: "Gudang Utama Jakarta",
    manager: "Joko Susilo",
    phone: "+62 21 8877 6655",
    address: "Kawasan Industri Pulogadung Blok B No. 12",
    city: "Jakarta Timur",
    capacity: 5000,
    occupancy: 78,
    status: "Active",
  },
  {
    id: "2",
    code: "WH-BDG-02",
    name: "Gudang Distribusi Bandung",
    manager: "Agus Setiawan",
    phone: "+62 22 7766 5544",
    address: "Jl. Soekarno-Hatta No. 450, Batununggal",
    city: "Bandung",
    capacity: 2500,
    occupancy: 45,
    status: "Active",
  },
  {
    id: "3",
    code: "WH-SBY-03",
    name: "Gudang Transit Surabaya",
    manager: "Rudi Hermawan",
    phone: "+62 31 6655 4433",
    address: "Kawasan Industri Rungkut Kidul Blok D No. 8",
    city: "Surabaya",
    capacity: 3500,
    occupancy: 92,
    status: "Active",
  },
  {
    id: "4",
    code: "WH-MDN-04",
    name: "Gudang Sumatera Medan",
    manager: "Bambang Wijaya",
    phone: "+62 61 5544 3322",
    address: "Jl. Kol. Yos Sudarso Km 10.5, Mabar",
    city: "Medan",
    capacity: 3000,
    occupancy: 0,
    status: "Inactive",
  },
];

export default function WarehousesPage() {
  const [warehouses, setWarehouses] = useState<WarehouseItem[]>(initialWarehouses);
  const [searchQuery, setSearchQuery] = useState("");

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<"add" | "edit" | "delete" | "view">("add");
  const [selectedWarehouse, setSelectedWarehouse] = useState<WarehouseItem | null>(null);

  // Form states
  const [formData, setFormData] = useState({
    code: "",
    name: "",
    manager: "",
    phone: "",
    address: "",
    city: "",
    capacity: 1000,
    occupancy: 0,
    status: "Active" as "Active" | "Inactive",
  });

  // Calculate statistics
  const totalWarehouses = warehouses.length;
  const activeWarehouses = warehouses.filter((w) => w.status === "Active").length;
  
  const totalCapacity = warehouses.reduce((acc, curr) => acc + curr.capacity, 0);
  
  const averageOccupancy = warehouses.length > 0
    ? Math.round(warehouses.reduce((acc, curr) => acc + curr.occupancy, 0) / warehouses.length)
    : 0;

  // Filtered list
  const filteredWarehouses = warehouses.filter((wh) =>
    wh.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    wh.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
    wh.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
    wh.manager.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Open modal helpers
  const openAddModal = () => {
    setFormData({
      code: `WH-${new Date().getTime().toString().substring(10)}`,
      name: "",
      manager: "",
      phone: "",
      address: "",
      city: "",
      capacity: 2000,
      occupancy: 0,
      status: "Active",
    });
    setModalType("add");
    setIsModalOpen(true);
  };

  const openEditModal = (wh: WarehouseItem) => {
    setSelectedWarehouse(wh);
    setFormData({
      code: wh.code,
      name: wh.name,
      manager: wh.manager,
      phone: wh.phone,
      address: wh.address,
      city: wh.city,
      capacity: wh.capacity,
      occupancy: wh.occupancy,
      status: wh.status,
    });
    setModalType("edit");
    setIsModalOpen(true);
  };

  const openDeleteModal = (wh: WarehouseItem) => {
    setSelectedWarehouse(wh);
    setModalType("delete");
    setIsModalOpen(true);
  };

  const openViewModal = (wh: WarehouseItem) => {
    setSelectedWarehouse(wh);
    setModalType("view");
    setIsModalOpen(true);
  };

  // Submit handlers
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formatted: WarehouseItem = {
      id: modalType === "add" ? Date.now().toString() : selectedWarehouse?.id || "",
      ...formData,
      capacity: Number(formData.capacity) || 0,
      occupancy: modalType === "add" ? 0 : Number(formData.occupancy) || 0,
    };

    if (modalType === "add") {
      setWarehouses([formatted, ...warehouses]);
    } else if (modalType === "edit" && selectedWarehouse) {
      setWarehouses(
        warehouses.map((wh) => (wh.id === selectedWarehouse.id ? formatted : wh))
      );
    }
    setIsModalOpen(false);
  };

  const handleDelete = () => {
    if (selectedWarehouse) {
      setWarehouses(warehouses.filter((wh) => wh.id !== selectedWarehouse.id));
      setIsModalOpen(false);
      setSelectedWarehouse(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold font-display text-gray-900">Warehouses (Gudang)</h1>
          <p className="text-sm text-gray-500 mt-1">
            Kelola data gudang penyimpanan barang, pengawas gudang, kapasitas total, dan persentase keterisian barang.
          </p>
        </div>
        <button
          onClick={openAddModal}
          className="btn btn-emerald bg-emerald-500 hover:bg-emerald-600 border-none text-white gap-2 flex items-center justify-center self-start sm:self-auto"
        >
          <Plus className="w-5 h-5" />
          Tambah Gudang Baru
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Warehouses Card */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center shrink-0">
            <Warehouse className="w-6 h-6 text-gray-500" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-semibold block uppercase">Total Gudang</span>
            <span className="text-2xl font-bold text-gray-900">{totalWarehouses} Unit</span>
          </div>
        </div>

        {/* Total Capacity Card */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
            <Gauge className="w-6 h-6 text-emerald-500" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-semibold block uppercase">Total Kapasitas</span>
            <span className="text-2xl font-bold text-gray-900">{totalCapacity.toLocaleString()} m³</span>
          </div>
        </div>

        {/* Average Occupancy Card */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
            <Layers className="w-6 h-6 text-blue-500" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-semibold block uppercase font-display">Rata-rata Terisi</span>
            <span className="text-2xl font-bold text-gray-900">{averageOccupancy}%</span>
          </div>
        </div>

        {/* Active Count Card */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6 text-emerald-500" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-semibold block uppercase">Gudang Aktif</span>
            <span className="text-2xl font-bold text-gray-900">{activeWarehouses} Gudang</span>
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
              placeholder="Cari kode, nama gudang, kota, manajer..."
              className="input input-sm input-bordered w-full pl-9 h-10 bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="text-xs text-gray-500 font-medium self-end sm:self-auto">
            Menampilkan <span className="text-gray-900 font-semibold">{filteredWarehouses.length}</span> Gudang
          </div>
        </div>

        {/* Table list */}
        <div className="overflow-x-auto">
          <table className="table table-md w-full min-w-[950px] whitespace-nowrap">
            <thead>
              <tr className="border-b border-gray-100 text-gray-500 bg-gray-50/40">
                <th className="font-semibold text-xs py-4 pl-6">KODE</th>
                <th className="font-semibold text-xs py-4">NAMA GUDANG & ALAMAT</th>
                <th className="font-semibold text-xs py-4">SUPERVISOR / MANAJER</th>
                <th className="font-semibold text-xs py-4">KAPASITAS TOTAL</th>
                <th className="font-semibold text-xs py-4">PERSENTASE TERISI</th>
                <th className="font-semibold text-xs py-4">KONTAK</th>
                <th className="font-semibold text-xs py-4">STATUS</th>
                <th className="font-semibold text-xs py-4 pr-6 text-right">AKSI</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredWarehouses.length > 0 ? (
                filteredWarehouses.map((wh) => (
                  <tr key={wh.id} className="hover:bg-gray-50/70 transition-colors">
                    <td className="py-4 pl-6">
                      <span className="font-mono text-xs font-semibold text-gray-600 bg-gray-100 px-2.5 py-1 rounded">
                        {wh.code}
                      </span>
                    </td>
                    <td className="py-4">
                      <div>
                        <span className="font-semibold text-gray-900 block text-sm">{wh.name}</span>
                        <span className="text-xs text-gray-400 flex items-center gap-1 mt-0.5 max-w-sm truncate">
                          <MapPin className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                          {wh.address} ({wh.city})
                        </span>
                      </div>
                    </td>
                    <td className="py-4 font-medium text-gray-700 text-sm">
                      <div className="flex items-center gap-1.5">
                        <User className="w-4 h-4 text-gray-400" />
                        <span>{wh.manager || "Belum Ditentukan"}</span>
                      </div>
                    </td>
                    <td className="py-4 text-gray-800 text-sm font-semibold">
                      {wh.capacity.toLocaleString()} m³
                    </td>
                    <td className="py-4">
                      <div className="flex items-center gap-2">
                        <progress
                          className={`progress w-20 ${
                            wh.occupancy > 85 ? "progress-error" : wh.occupancy > 60 ? "progress-warning" : "progress-success"
                          }`}
                          value={wh.occupancy}
                          max="100"
                        ></progress>
                        <span className="text-xs font-semibold text-gray-700">{wh.occupancy}%</span>
                      </div>
                    </td>
                    <td className="py-4 text-gray-600 text-xs">
                      <div className="flex items-center gap-1">
                        <Phone className="w-3.5 h-3.5 text-gray-400" />
                        <span>{wh.phone}</span>
                      </div>
                    </td>
                    <td className="py-4">
                      {wh.status === "Active" ? (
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
                          onClick={() => openViewModal(wh)}
                          className="btn btn-square btn-ghost btn-sm text-gray-500 hover:text-blue-600 hover:bg-blue-50"
                          title="Detail"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => openEditModal(wh)}
                          className="btn btn-square btn-ghost btn-sm text-gray-500 hover:text-emerald-600 hover:bg-emerald-50"
                          title="Edit"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => openDeleteModal(wh)}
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
                    Tidak ada data gudang yang cocok dengan pencarian Anda.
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

            {modalType === "view" && selectedWarehouse ? (
              // DETAIL VIEW MODAL
              <div className="space-y-5">
                <div className="flex items-center gap-3.5 border-b border-gray-100 pb-4">
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-700">
                    <Warehouse className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">{selectedWarehouse.name}</h3>
                    <span className="font-mono text-xs font-semibold text-gray-500 bg-gray-100 px-2 py-0.5 rounded mt-1 inline-block">
                      Kode: {selectedWarehouse.code}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div className="space-y-1">
                    <span className="text-xs text-gray-400 block uppercase font-semibold">Supervisor / Pimpinan</span>
                    <span className="text-gray-800 font-semibold flex items-center gap-1.5">
                      <User className="w-4 h-4 text-gray-400" /> {selectedWarehouse.manager}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs text-gray-400 block uppercase font-semibold">No. Telepon</span>
                    <span className="text-gray-800 font-semibold flex items-center gap-1.5">
                      <Phone className="w-4 h-4 text-gray-400" /> {selectedWarehouse.phone}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs text-gray-400 block uppercase font-semibold">Kapasitas Maksimum</span>
                    <span className="text-gray-800 font-bold">{selectedWarehouse.capacity.toLocaleString()} m³</span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs text-gray-400 block uppercase font-semibold">Tingkat Keterisian</span>
                    <div className="flex items-center gap-2 mt-1">
                      <progress
                        className={`progress w-20 ${
                          selectedWarehouse.occupancy > 85 ? "progress-error" : selectedWarehouse.occupancy > 60 ? "progress-warning" : "progress-success"
                        }`}
                        value={selectedWarehouse.occupancy}
                        max="100"
                      ></progress>
                      <span className="text-xs font-semibold text-gray-800">{selectedWarehouse.occupancy}%</span>
                    </div>
                  </div>
                  <div className="space-y-1 sm:col-span-2">
                    <span className="text-xs text-gray-400 block uppercase font-semibold">Status</span>
                    <div>
                      {selectedWarehouse.status === "Active" ? (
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
                    <span className="text-xs text-gray-400 block uppercase font-semibold">Alamat Lengkap</span>
                    <span className="text-gray-800 flex items-start gap-1.5 leading-relaxed">
                      <MapPin className="w-4.5 h-4.5 text-gray-400 mt-0.5 shrink-0" />
                      {selectedWarehouse.address} ({selectedWarehouse.city})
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
                  {modalType === "add" ? "Tambah Gudang Baru" : "Edit Gudang"}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700">Kode Gudang</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: WH-JKT-01"
                      className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.code}
                      onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                    />
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700">Nama Gudang</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: Gudang Utama"
                      className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700">Supervisor / Manager</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Nama kepala gudang"
                      className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.manager}
                      onChange={(e) => setFormData({ ...formData, manager: e.target.value })}
                    />
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700 font-display">Kota</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: Jakarta Timur"
                      className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700 flex items-center gap-1">
                        <Phone className="w-3.5 h-3.5 text-gray-400" /> Telepon Kontak
                      </span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: +62 21 xxx"
                      className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700">Kapasitas Maks (m³)</span>
                    </label>
                    <input
                      type="number"
                      required
                      min="1"
                      className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.capacity}
                      onChange={(e) => setFormData({ ...formData, capacity: Number(e.target.value) || 0 })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {modalType === "edit" && (
                    <div className="form-control">
                      <label className="label">
                        <span className="label-text font-semibold text-gray-700">Tingkat Keterisian (%)</span>
                      </label>
                      <input
                        type="number"
                        min="0"
                        max="100"
                        className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                        value={formData.occupancy}
                        onChange={(e) => setFormData({ ...formData, occupancy: Number(e.target.value) || 0 })}
                      />
                    </div>
                  )}

                  <div className="form-control sm:col-span-2">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700">Status</span>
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
                    placeholder="Tulis alamat fisik gudang..."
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
                  Apakah Anda yakin ingin menghapus gudang{" "}
                  <span className="font-semibold text-gray-800">{selectedWarehouse?.name} ({selectedWarehouse?.code})</span>?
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
                    Hapus Gudang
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
