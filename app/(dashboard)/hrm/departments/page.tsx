"use client";

import React, { useState } from "react";
import { Plus, Search, Edit2, Trash2, Users, CheckCircle2, XCircle, X } from "lucide-react";

interface Department {
  id: string;
  code: string;
  name: string;
  manager: string;
  employeesCount: number;
  description: string;
  status: "Active" | "Inactive";
}

const initialDepartments: Department[] = [
  {
    id: "1",
    code: "HRD",
    name: "Human Resources Department",
    manager: "Siti Rahma",
    employeesCount: 12,
    description: "Mengelola rekrutmen, pelatihan, payroll, dan hubungan karyawan.",
    status: "Active",
  },
  {
    id: "2",
    code: "ITD",
    name: "Information Technology",
    manager: "Budi Santoso",
    employeesCount: 18,
    description: "Mengelola infrastruktur jaringan, hardware, software, dan keamanan data.",
    status: "Active",
  },
  {
    id: "3",
    code: "FIN",
    name: "Finance & Accounting",
    manager: "Dewi Lestari",
    employeesCount: 8,
    description: "Mengelola pembukuan, anggaran, kepatuhan pajak, dan arus kas perusahaan.",
    status: "Active",
  },
  {
    id: "4",
    code: "MKT",
    name: "Marketing & Sales",
    manager: "Reza Rahadian",
    employeesCount: 25,
    description: "Menangani branding, pemasaran produk, kampanye iklan, dan penjualan.",
    status: "Active",
  },
  {
    id: "5",
    code: "OPS",
    name: "Operations",
    manager: "Ahmad Faisal",
    employeesCount: 30,
    description: "Mengawasi jalannya proses produksi harian dan kualitas layanan.",
    status: "Inactive",
  },
];

export default function DepartmentsPage() {
  const [departments, setDepartments] = useState<Department[]>(initialDepartments);
  const [searchQuery, setSearchQuery] = useState("");
  
  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<"add" | "edit" | "delete">("add");
  const [selectedDept, setSelectedDept] = useState<Department | null>(null);

  // Form states
  const [formData, setFormData] = useState({
    code: "",
    name: "",
    manager: "",
    employeesCount: 0,
    description: "",
    status: "Active" as "Active" | "Inactive",
  });

  // Filtered list
  const filteredDepartments = departments.filter((dept) =>
    dept.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    dept.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
    dept.manager.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Open modal helpers
  const openAddModal = () => {
    setFormData({
      code: "",
      name: "",
      manager: "",
      employeesCount: 0,
      description: "",
      status: "Active",
    });
    setModalType("add");
    setIsModalOpen(true);
  };

  const openEditModal = (dept: Department) => {
    setSelectedDept(dept);
    setFormData({
      code: dept.code,
      name: dept.name,
      manager: dept.manager,
      employeesCount: dept.employeesCount,
      description: dept.description,
      status: dept.status,
    });
    setModalType("edit");
    setIsModalOpen(true);
  };

  const openDeleteModal = (dept: Department) => {
    setSelectedDept(dept);
    setModalType("delete");
    setIsModalOpen(true);
  };

  // Submit handlers
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (modalType === "add") {
      const newDept: Department = {
        id: Date.now().toString(),
        ...formData,
      };
      setDepartments([newDept, ...departments]);
    } else if (modalType === "edit" && selectedDept) {
      setDepartments(
        departments.map((dept) =>
          dept.id === selectedDept.id ? { ...dept, ...formData } : dept
        )
      );
    }
    setIsModalOpen(false);
  };

  const handleDelete = () => {
    if (selectedDept) {
      setDepartments(departments.filter((dept) => dept.id !== selectedDept.id));
      setIsModalOpen(false);
      setSelectedDept(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold font-display text-gray-900">Departments</h1>
          <p className="text-sm text-gray-500 mt-1">
            Kelola struktur departemen, kepala divisi, dan jumlah staf di perusahaan Anda.
          </p>
        </div>
        <button
          onClick={openAddModal}
          className="btn btn-emerald bg-emerald-500 hover:bg-emerald-600 border-none text-white gap-2 flex items-center justify-center self-start sm:self-auto"
        >
          <Plus className="w-5 h-5" />
          Tambah Departemen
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
              placeholder="Cari kode, nama, atau manajer..."
              className="input input-sm input-bordered w-full pl-9 h-10 bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="text-xs text-gray-500 font-medium self-end sm:self-auto">
            Menampilkan <span className="text-gray-900 font-semibold">{filteredDepartments.length}</span> Departemen
          </div>
        </div>

        {/* Table list */}
        <div className="overflow-x-auto">
          <table className="table table-md w-full min-w-[850px] whitespace-nowrap">
            <thead>
              <tr className="border-b border-gray-100 text-gray-500 bg-gray-50/40">
                <th className="font-semibold text-xs py-4 pl-6">KODE</th>
                <th className="font-semibold text-xs py-4">NAMA DEPARTEMEN</th>
                <th className="font-semibold text-xs py-4">KEPALA DEPARTEMEN</th>
                <th className="font-semibold text-xs py-4">JUMLAH STAF</th>
                <th className="font-semibold text-xs py-4">STATUS</th>
                <th className="font-semibold text-xs py-4 pr-6 text-right">AKSI</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredDepartments.length > 0 ? (
                filteredDepartments.map((dept) => (
                  <tr key={dept.id} className="hover:bg-gray-50/70 transition-colors">
                    <td className="py-4 pl-6">
                      <span className="badge badge-outline border-gray-300 text-gray-600 font-mono font-semibold px-2.5 py-1">
                        {dept.code}
                      </span>
                    </td>
                    <td className="py-4">
                      <div>
                        <span className="font-semibold text-gray-900 block text-sm">{dept.name}</span>
                        <span className="text-xs text-gray-400 block max-w-sm truncate mt-0.5">
                          {dept.description || "Tidak ada deskripsi"}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 font-medium text-gray-700 text-sm">
                      {dept.manager || "Belum Ditentukan"}
                    </td>
                    <td className="py-4">
                      <div className="flex items-center gap-1.5 text-gray-700 text-sm">
                        <Users className="w-4 h-4 text-gray-400" />
                        <span>{dept.employeesCount} Karyawan</span>
                      </div>
                    </td>
                    <td className="py-4">
                      {dept.status === "Active" ? (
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
                          onClick={() => openEditModal(dept)}
                          className="btn btn-square btn-ghost btn-sm text-gray-500 hover:text-emerald-600 hover:bg-emerald-50"
                          title="Edit"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => openDeleteModal(dept)}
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
                    Tidak ada data departemen yang cocok dengan pencarian Anda.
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
                  {modalType === "add" ? "Tambah Departemen Baru" : "Edit Departemen"}
                </h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700">Kode Departemen</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: HRD, ITD"
                      className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.code}
                      onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                    />
                  </div>
                  
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700">Nama Departemen</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: Human Resources"
                      className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700">Kepala Departemen (Manager)</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Nama kepala divisi"
                      className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.manager}
                      onChange={(e) => setFormData({ ...formData, manager: e.target.value })}
                    />
                  </div>

                  <div className="form-control">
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
                    <span className="label-text font-semibold text-gray-700">Jumlah Staf Awal</span>
                  </label>
                  <input
                    type="number"
                    min="0"
                    className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                    value={formData.employeesCount}
                    onChange={(e) => setFormData({ ...formData, employeesCount: parseInt(e.target.value) || 0 })}
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold text-gray-700">Deskripsi</span>
                  </label>
                  <textarea
                    placeholder="Tulis deskripsi fungsi departemen..."
                    rows={3}
                    className="textarea textarea-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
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
                  Apakah Anda yakin ingin menghapus departemen{" "}
                  <span className="font-semibold text-gray-800">{selectedDept?.name} ({selectedDept?.code})</span>?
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
                    Hapus Departemen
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
