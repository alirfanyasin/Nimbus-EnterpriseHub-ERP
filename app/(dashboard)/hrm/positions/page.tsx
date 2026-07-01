"use client";

import React, { useState } from "react";
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  CheckCircle2,
  XCircle,
  X,
  Award,
  Briefcase,
  DollarSign,
} from "lucide-react";

interface Position {
  id: string;
  code: string;
  name: string;
  department: string;
  jobGrade: string;
  salaryRange: string;
  status: "Active" | "Inactive";
  description: string;
}

const initialPositions: Position[] = [
  {
    id: "1",
    code: "POS-MGR-HR",
    name: "HR Manager",
    department: "Human Resources Department",
    jobGrade: "Manager",
    salaryRange: "Rp 12,000,000 - Rp 18,000,000",
    status: "Active",
    description:
      "Mengawasi administrasi personalia, strategi rekrutmen, penilaian kinerja, dan hubungan industrial karyawan.",
  },
  {
    id: "2",
    code: "POS-SR-SWE",
    name: "Senior Software Engineer",
    department: "Information Technology",
    jobGrade: "Senior Staff",
    salaryRange: "Rp 15,000,000 - Rp 25,000,000",
    status: "Active",
    description:
      "Merancang arsitektur aplikasi, menulis kode berkualitas tinggi, melakukan code review, dan membimbing junior engineer.",
  },
  {
    id: "3",
    code: "POS-ACC-FIN",
    name: "Accounting Specialist",
    department: "Finance & Accounting",
    jobGrade: "Staff",
    salaryRange: "Rp 7,000,000 - Rp 10,000,000",
    status: "Active",
    description:
      "Menyusun laporan keuangan bulanan, rekonsiliasi bank, mengelola faktur pajak, dan memantau transaksi harian.",
  },
  {
    id: "4",
    code: "POS-MKT-EXEC",
    name: "Marketing Executive",
    department: "Marketing & Sales",
    jobGrade: "Staff",
    salaryRange: "Rp 6,500,000 - Rp 9,000,000",
    status: "Active",
    description:
      "Menjalankan kampanye iklan digital, merancang materi promosi, riset pasar, dan membantu penjualan produk.",
  },
  {
    id: "5",
    code: "POS-OPS-SUP",
    name: "Operations Supervisor",
    department: "Operations",
    jobGrade: "Supervisor",
    salaryRange: "Rp 9,000,000 - Rp 13,000,000",
    status: "Inactive",
    description:
      "Mengawasi alur kerja operasional harian, kepatuhan keselamatan kerja, dan pencapaian target produksi.",
  },
];

const availableDepartments = [
  "Human Resources Department",
  "Information Technology",
  "Finance & Accounting",
  "Marketing & Sales",
  "Operations",
];

const jobGrades = [
  "Executive",
  "Manager",
  "Supervisor",
  "Senior Staff",
  "Staff",
  "Intern",
];

export default function PositionsPage() {
  const [positions, setPositions] = useState<Position[]>(initialPositions);
  const [searchQuery, setSearchQuery] = useState("");

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<"add" | "edit" | "delete">("add");
  const [selectedPosition, setSelectedPosition] = useState<Position | null>(
    null,
  );

  // Form states
  const [formData, setFormData] = useState({
    code: "",
    name: "",
    department: availableDepartments[0],
    jobGrade: jobGrades[4],
    salaryRange: "",
    status: "Active" as "Active" | "Inactive",
    description: "",
  });

  // Filtered list
  const filteredPositions = positions.filter(
    (pos) =>
      pos.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pos.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pos.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pos.jobGrade.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  // Open modal helpers
  const openAddModal = () => {
    setFormData({
      code: "",
      name: "",
      department: availableDepartments[0],
      jobGrade: jobGrades[4],
      salaryRange: "",
      status: "Active",
      description: "",
    });
    setModalType("add");
    setIsModalOpen(true);
  };

  const openEditModal = (pos: Position) => {
    setSelectedPosition(pos);
    setFormData({
      code: pos.code,
      name: pos.name,
      department: pos.department,
      jobGrade: pos.jobGrade,
      salaryRange: pos.salaryRange,
      status: pos.status,
      description: pos.description,
    });
    setModalType("edit");
    setIsModalOpen(true);
  };

  const openDeleteModal = (pos: Position) => {
    setSelectedPosition(pos);
    setModalType("delete");
    setIsModalOpen(true);
  };

  // Submit handlers
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (modalType === "add") {
      const newPos: Position = {
        id: Date.now().toString(),
        ...formData,
      };
      setPositions([newPos, ...positions]);
    } else if (modalType === "edit" && selectedPosition) {
      setPositions(
        positions.map((pos) =>
          pos.id === selectedPosition.id ? { ...pos, ...formData } : pos,
        ),
      );
    }
    setIsModalOpen(false);
  };

  const handleDelete = () => {
    if (selectedPosition) {
      setPositions(positions.filter((pos) => pos.id !== selectedPosition.id));
      setIsModalOpen(false);
      setSelectedPosition(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold font-display text-gray-900">
            Positions (Jabatan)
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Kelola tingkatan jabatan (job grade), departemen penempatan, dan
            estimasi kisaran gaji karyawan.
          </p>
        </div>
        <button
          onClick={openAddModal}
          className="btn btn-emerald bg-emerald-500 hover:bg-emerald-600 border-none text-white gap-2 flex items-center justify-center self-start sm:self-auto"
        >
          <Plus className="w-5 h-5" />
          Tambah Jabatan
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
              placeholder="Cari jabatan, departemen, kode..."
              className="input input-sm input-bordered w-full pl-9 h-10 bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="text-xs text-gray-500 font-medium self-end sm:self-auto">
            Menampilkan{" "}
            <span className="text-gray-900 font-semibold">
              {filteredPositions.length}
            </span>{" "}
            Jabatan
          </div>
        </div>

        {/* Table list */}
        <div className="overflow-x-auto">
          <table className="table table-md w-full min-w-[850px] whitespace-nowrap">
            <thead>
              <tr className="border-b border-gray-100 text-gray-500 bg-gray-50/40">
                <th className="font-semibold text-xs py-4 pl-6">KODE</th>
                <th className="font-semibold text-xs py-4">
                  NAMA JABATAN & DESKRIPSI
                </th>
                <th className="font-semibold text-xs py-4">DEPARTEMEN</th>
                <th className="font-semibold text-xs py-4">GOLONGAN (GRADE)</th>
                <th className="font-semibold text-xs py-4">ESTIMASI GAJI</th>
                <th className="font-semibold text-xs py-4">STATUS</th>
                <th className="font-semibold text-xs py-4 pr-6 text-right">
                  AKSI
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredPositions.length > 0 ? (
                filteredPositions.map((pos) => (
                  <tr
                    key={pos.id}
                    className="hover:bg-gray-50/70 transition-colors"
                  >
                    <td className="py-4 pl-6">
                      <span className="badge badge-outline text-nowrap border-gray-300 text-gray-600 font-mono font-semibold px-2.5 py-1">
                        {pos.code}
                      </span>
                    </td>
                    <td className="py-4">
                      <div>
                        <span className="font-semibold text-gray-900 block text-sm">
                          {pos.name}
                        </span>
                        <span className="text-xs text-gray-400 block max-w-xs truncate mt-0.5">
                          {pos.description || "Tidak ada deskripsi"}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 text-gray-700 text-sm font-medium">
                      {pos.department}
                    </td>
                    <td className="py-4">
                      <div className="flex items-center gap-1 text-gray-700 text-sm">
                        <Award className="w-4 h-4 text-emerald-500" />
                        <span>{pos.jobGrade}</span>
                      </div>
                    </td>
                    <td className="py-4 text-gray-600 text-sm">
                      <div className="flex items-center gap-1">
                        <DollarSign className="w-3.5 h-3.5 text-gray-400" />
                        <span>{pos.salaryRange || "-"}</span>
                      </div>
                    </td>
                    <td className="py-4">
                      {pos.status === "Active" ? (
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
                          onClick={() => openEditModal(pos)}
                          className="btn btn-square btn-ghost btn-sm text-gray-500 hover:text-emerald-600 hover:bg-emerald-50"
                          title="Edit"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => openDeleteModal(pos)}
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
                  <td
                    colSpan={7}
                    className="text-center py-12 text-gray-400 text-sm"
                  >
                    Tidak ada data jabatan yang cocok dengan pencarian Anda.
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
                  {modalType === "add" ? "Tambah Jabatan Baru" : "Edit Jabatan"}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700">
                        Kode Jabatan
                      </span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: POS-SWE, POS-MGR"
                      className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.code}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          code: e.target.value.toUpperCase(),
                        })
                      }
                    />
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700">
                        Nama Jabatan
                      </span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: Senior Developer"
                      className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700">
                        Departemen
                      </span>
                    </label>
                    <select
                      className="select select-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.department}
                      onChange={(e) =>
                        setFormData({ ...formData, department: e.target.value })
                      }
                    >
                      {availableDepartments.map((dept) => (
                        <option key={dept} value={dept}>
                          {dept}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700">
                        Golongan (Job Grade)
                      </span>
                    </label>
                    <select
                      className="select select-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.jobGrade}
                      onChange={(e) =>
                        setFormData({ ...formData, jobGrade: e.target.value })
                      }
                    >
                      {jobGrades.map((grade) => (
                        <option key={grade} value={grade}>
                          {grade}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700 flex items-center gap-1">
                        <DollarSign className="w-3.5 h-3.5 text-gray-400" />{" "}
                        Kisaran Gaji
                      </span>
                    </label>
                    <input
                      type="text"
                      placeholder="Contoh: Rp 8,000,000 - Rp 12,000,000"
                      className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.salaryRange}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          salaryRange: e.target.value,
                        })
                      }
                    />
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700">
                        Status
                      </span>
                    </label>
                    <select
                      className="select select-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.status}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          status: e.target.value as "Active" | "Inactive",
                        })
                      }
                    >
                      <option value="Active">Aktif</option>
                      <option value="Inactive">Non-aktif</option>
                    </select>
                  </div>
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold text-gray-700">
                      Deskripsi Pekerjaan / Kualifikasi
                    </span>
                  </label>
                  <textarea
                    placeholder="Tulis deskripsi tanggung jawab jabatan..."
                    rows={3}
                    className="textarea textarea-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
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
                <h3 className="text-lg font-bold font-display text-gray-900">
                  Konfirmasi Hapus
                </h3>
                <p className="text-sm text-gray-500">
                  Apakah Anda yakin ingin menghapus jabatan{" "}
                  <span className="font-semibold text-gray-800">
                    {selectedPosition?.name} ({selectedPosition?.code})
                  </span>
                  ? Tindakan ini tidak dapat dibatalkan.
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
                    Hapus Jabatan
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
