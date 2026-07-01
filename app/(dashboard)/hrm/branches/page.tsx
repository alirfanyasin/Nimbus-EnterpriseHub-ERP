"use client";

import React, { useState } from "react";
import { Plus, Search, Edit2, Trash2, MapPin, CheckCircle2, XCircle, X, Phone, Mail, Building } from "lucide-react";

interface Branch {
  id: string;
  code: string;
  name: string;
  manager: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  status: "Active" | "Inactive";
}

const initialBranches: Branch[] = [
  {
    id: "1",
    code: "BR-JKT",
    name: "Cabang Jakarta Pusat",
    manager: "Hendrawan Pratama",
    phone: "+62 21 5556 7788",
    email: "jkt.central@nimbus.io",
    address: "Jl. Jenderal Sudirman No. 45, Kebayoran Baru",
    city: "Jakarta Pusat",
    status: "Active",
  },
  {
    id: "2",
    code: "BR-BDG",
    name: "Cabang Bandung Dago",
    manager: "Fanny Amelia",
    phone: "+62 22 4443 2211",
    email: "bdg.dago@nimbus.io",
    address: "Jl. Ir. H. Juanda No. 102, Dago",
    city: "Bandung",
    status: "Active",
  },
  {
    id: "3",
    code: "BR-SBY",
    name: "Cabang Surabaya Gubeng",
    manager: "Rian Hidayat",
    phone: "+62 31 7776 5544",
    email: "sby.gubeng@nimbus.io",
    address: "Jl. Raya Gubeng No. 18, Tambaksari",
    city: "Surabaya",
    status: "Active",
  },
  {
    id: "4",
    code: "BR-MDN",
    name: "Cabang Medan Merdeka",
    manager: "Zulkifli Lubis",
    phone: "+62 61 9988 7766",
    email: "mdn.merdeka@nimbus.io",
    address: "Jl. Merdeka No. 89, Medan Baru",
    city: "Medan",
    status: "Inactive",
  },
];

export default function BranchesPage() {
  const [branches, setBranches] = useState<Branch[]>(initialBranches);
  const [searchQuery, setSearchQuery] = useState("");

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<"add" | "edit" | "delete">("add");
  const [selectedBranch, setSelectedBranch] = useState<Branch | null>(null);

  // Form states
  const [formData, setFormData] = useState({
    code: "",
    name: "",
    manager: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    status: "Active" as "Active" | "Inactive",
  });

  // Filtered list
  const filteredBranches = branches.filter((branch) =>
    branch.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    branch.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
    branch.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
    branch.manager.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Open modal helpers
  const openAddModal = () => {
    setFormData({
      code: "",
      name: "",
      manager: "",
      phone: "",
      email: "",
      address: "",
      city: "",
      status: "Active",
    });
    setModalType("add");
    setIsModalOpen(true);
  };

  const openEditModal = (branch: Branch) => {
    setSelectedBranch(branch);
    setFormData({
      code: branch.code,
      name: branch.name,
      manager: branch.manager,
      phone: branch.phone,
      email: branch.email,
      address: branch.address,
      city: branch.city,
      status: branch.status,
    });
    setModalType("edit");
    setIsModalOpen(true);
  };

  const openDeleteModal = (branch: Branch) => {
    setSelectedBranch(branch);
    setModalType("delete");
    setIsModalOpen(true);
  };

  // Submit handlers
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (modalType === "add") {
      const newBranch: Branch = {
        id: Date.now().toString(),
        ...formData,
      };
      setBranches([newBranch, ...branches]);
    } else if (modalType === "edit" && selectedBranch) {
      setBranches(
        branches.map((b) =>
          b.id === selectedBranch.id ? { ...b, ...formData } : b
        )
      );
    }
    setIsModalOpen(false);
  };

  const handleDelete = () => {
    if (selectedBranch) {
      setBranches(branches.filter((b) => b.id !== selectedBranch.id));
      setIsModalOpen(false);
      setSelectedBranch(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold font-display text-gray-900">Branches (Cabang)</h1>
          <p className="text-sm text-gray-500 mt-1">
            Kelola unit cabang perusahaan, alamat, kontak, dan penanggung jawab operasional kantor cabang.
          </p>
        </div>
        <button
          onClick={openAddModal}
          className="btn btn-emerald bg-emerald-500 hover:bg-emerald-600 border-none text-white gap-2 flex items-center justify-center self-start sm:self-auto"
        >
          <Plus className="w-5 h-5" />
          Tambah Cabang
        </button>
      </div>

      {/* Main Card container */}
      <div className="bg-white border border-gray-100 rounded-2xl shadow-xs overflow-hidden">
        {/* Search & Filter Bar */}
        <div className="p-5 border-b border-gray-100 flex flex-col sm:flex-row gap-4 justify-between items-center bg-gray-50/50">
          <div className="relative w-full sm:w-80">
            <span className="absolute inset-y-0 left-3 flex items-center text-gray-400">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              placeholder="Cari cabang, kota, kode, manajer..."
              className="input input-sm input-bordered w-full pl-9 h-10 bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="text-xs text-gray-500 font-medium self-end sm:self-auto">
            Menampilkan <span className="text-gray-900 font-semibold">{filteredBranches.length}</span> Cabang
          </div>
        </div>

        {/* Table list */}
        <div className="overflow-x-auto">
          <table className="table table-md w-full min-w-[850px] whitespace-nowrap">
            <thead>
              <tr className="border-b border-gray-100 text-gray-500 bg-gray-50/40">
                <th className="font-semibold text-xs py-4 pl-6">KODE</th>
                <th className="font-semibold text-xs py-4">NAMA CABANG & KOTA</th>
                <th className="font-semibold text-xs py-4">MANAJER CABANG</th>
                <th className="font-semibold text-xs py-4">KONTAK</th>
                <th className="font-semibold text-xs py-4">STATUS</th>
                <th className="font-semibold text-xs py-4 pr-6 text-right">AKSI</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredBranches.length > 0 ? (
                filteredBranches.map((branch) => (
                  <tr key={branch.id} className="hover:bg-gray-50/70 transition-colors">
                    <td className="py-4 pl-6">
                      <span className="badge badge-outline border-gray-300 text-gray-600 font-mono font-semibold px-2.5 py-1">
                        {branch.code}
                      </span>
                    </td>
                    <td className="py-4">
                      <div>
                        <span className="font-semibold text-gray-900 block text-sm">{branch.name}</span>
                        <span className="text-xs text-gray-400 flex items-center gap-1 mt-0.5 max-w-sm truncate">
                          <MapPin className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                          {branch.address} ({branch.city})
                        </span>
                      </div>
                    </td>
                    <td className="py-4 font-medium text-gray-700 text-sm">
                      <div className="flex items-center gap-1.5">
                        <Building className="w-4 h-4 text-gray-400" />
                        <span>{branch.manager || "Belum Ditentukan"}</span>
                      </div>
                    </td>
                    <td className="py-4 text-xs text-gray-600 space-y-1">
                      <div className="flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5 text-gray-400" />
                        <span>{branch.phone}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Mail className="w-3.5 h-3.5 text-gray-400" />
                        <span>{branch.email}</span>
                      </div>
                    </td>
                    <td className="py-4">
                      {branch.status === "Active" ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Aktif
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-gray-600 bg-gray-100 px-2.5 py-1 rounded-full">
                          <XCircle className="w-3.5 h-3.5 text-gray-400" />
                          Non-aktif
                        </span>
                      )}
                    </td>
                    <td className="py-4 pr-6 text-right">
                      <div className="flex justify-end gap-1">
                        <button
                          onClick={() => openEditModal(branch)}
                          className="btn btn-square btn-ghost btn-sm text-gray-500 hover:text-emerald-600 hover:bg-emerald-50"
                          title="Edit"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => openDeleteModal(branch)}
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
                  <td colSpan={6} className="text-center py-12 text-gray-400 text-sm">
                    Tidak ada data cabang yang cocok dengan pencarian Anda.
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

            {modalType !== "delete" ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-lg font-bold font-display text-gray-900">
                  {modalType === "add" ? "Tambah Cabang Baru" : "Edit Cabang"}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700">Kode Cabang</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: BR-JKT, BR-BDG"
                      className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.code}
                      onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                    />
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700">Nama Cabang</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: Cabang Jakarta Pusat"
                      className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700">Pimpinan / Kepala Cabang</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Nama kepala cabang"
                      className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.manager}
                      onChange={(e) => setFormData({ ...formData, manager: e.target.value })}
                    />
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700">Kota</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: Jakarta Pusat, Bandung"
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
                        <Phone className="w-3.5 h-3.5 text-gray-400" /> Telepon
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
                      <span className="label-text font-semibold text-gray-700 flex items-center gap-1">
                        <Mail className="w-3.5 h-3.5 text-gray-400" /> Email Cabang
                      </span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="Contoh: cabang@nimbus.io"
                      className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="form-control sm:col-span-2">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700">Status</span>
                    </label>
                    <select
                      className="select select-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.status}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value as "Active" | "Inactive" })}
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
                    placeholder="Tulis alamat kantor cabang lengkap..."
                    rows={2}
                    className="textarea textarea-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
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
              <div className="space-y-4">
                <h3 className="text-lg font-bold font-display text-gray-900">Konfirmasi Hapus</h3>
                <p className="text-sm text-gray-500">
                  Apakah Anda yakin ingin menghapus cabang{" "}
                  <span className="font-semibold text-gray-800">{selectedBranch?.name} ({selectedBranch?.code})</span>?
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
                    Hapus Cabang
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
