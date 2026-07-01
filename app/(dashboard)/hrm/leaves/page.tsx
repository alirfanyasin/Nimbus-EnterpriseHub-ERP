"use client";

import React, { useState } from "react";
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  CheckCircle2,
  XCircle,
  Clock,
  Calendar,
  X,
  FileText,
  ThumbsUp,
  ThumbsDown,
  Check,
} from "lucide-react";

interface LeaveRequest {
  id: string;
  nip: string;
  name: string;
  leaveType: "Cuti Tahunan" | "Cuti Sakit" | "Cuti Hamil" | "Izin Penting";
  startDate: string;
  endDate: string;
  totalDays: number;
  reason: string;
  status: "Pending" | "Approved" | "Rejected";
}

const initialLeaves: LeaveRequest[] = [
  {
    id: "1",
    nip: "EMP-2022-001",
    name: "Aulia Rahman",
    leaveType: "Cuti Tahunan",
    startDate: "2026-07-05",
    endDate: "2026-07-08",
    totalDays: 4,
    reason: "Acara pernikahan keluarga di kampung halaman.",
    status: "Pending",
  },
  {
    id: "2",
    nip: "EMP-2023-014",
    name: "Siti Rahma",
    leaveType: "Cuti Sakit",
    startDate: "2026-06-28",
    endDate: "2026-06-29",
    totalDays: 2,
    reason: "Sakit demam berdarah (surat dokter terlampir).",
    status: "Approved",
  },
  {
    id: "3",
    nip: "EMP-2021-005",
    name: "Budi Santoso",
    leaveType: "Cuti Tahunan",
    startDate: "2026-07-12",
    endDate: "2026-07-14",
    totalDays: 3,
    reason: "Liburan keluarga tahunan.",
    status: "Pending",
  },
  {
    id: "4",
    nip: "EMP-2024-032",
    name: "Dewi Lestari",
    leaveType: "Izin Penting",
    startDate: "2026-06-15",
    endDate: "2026-06-15",
    totalDays: 1,
    reason: "Mengurus perpanjangan dokumen pribadi di imigrasi.",
    status: "Rejected",
  },
  {
    id: "5",
    nip: "EMP-2023-088",
    name: "Ahmad Faisal",
    leaveType: "Cuti Hamil",
    startDate: "2026-08-01",
    endDate: "2026-10-31",
    totalDays: 90,
    reason: "Cuti melahirkan anak pertama.",
    status: "Approved",
  },
];

const availableEmployees = [
  { nip: "EMP-2022-001", name: "Aulia Rahman" },
  { nip: "EMP-2023-014", name: "Siti Rahma" },
  { nip: "EMP-2021-005", name: "Budi Santoso" },
  { nip: "EMP-2024-032", name: "Dewi Lestari" },
  { nip: "EMP-2023-088", name: "Ahmad Faisal" },
];

const leaveTypes = ["Cuti Tahunan", "Cuti Sakit", "Cuti Hamil", "Izin Penting"];

export default function LeaveManagementPage() {
  const [leaves, setLeaves] = useState<LeaveRequest[]>(initialLeaves);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<"All" | "Pending" | "Approved" | "Rejected">("All");

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<"add" | "edit" | "delete">("add");
  const [selectedLeave, setSelectedLeave] = useState<LeaveRequest | null>(null);

  // Form states
  const [formData, setFormData] = useState({
    nip: availableEmployees[0].nip,
    leaveType: "Cuti Tahunan" as any,
    startDate: "",
    endDate: "",
    reason: "",
    status: "Pending" as "Pending" | "Approved" | "Rejected",
  });

  // Calculate stats
  const totalRequests = leaves.length;
  const pendingRequests = leaves.filter((l) => l.status === "Pending").length;
  const approvedRequests = leaves.filter((l) => l.status === "Approved").length;
  const rejectedRequests = leaves.filter((l) => l.status === "Rejected").length;

  // Filtered list
  const filteredLeaves = leaves.filter((leave) => {
    const matchesSearch =
      leave.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      leave.nip.toLowerCase().includes(searchQuery.toLowerCase()) ||
      leave.leaveType.toLowerCase().includes(searchQuery.toLowerCase()) ||
      leave.reason.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === "All" || leave.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  // Open modal helpers
  const openAddModal = () => {
    setFormData({
      nip: availableEmployees[0].nip,
      leaveType: "Cuti Tahunan",
      startDate: new Date().toISOString().split("T")[0],
      endDate: new Date().toISOString().split("T")[0],
      reason: "",
      status: "Pending",
    });
    setModalType("add");
    setIsModalOpen(true);
  };

  const openEditModal = (leave: LeaveRequest) => {
    setSelectedLeave(leave);
    setFormData({
      nip: leave.nip,
      leaveType: leave.leaveType,
      startDate: leave.startDate,
      endDate: leave.endDate,
      reason: leave.reason,
      status: leave.status,
    });
    setModalType("edit");
    setIsModalOpen(true);
  };

  const openDeleteModal = (leave: LeaveRequest) => {
    setSelectedLeave(leave);
    setModalType("delete");
    setIsModalOpen(true);
  };

  // Status handlers
  const handleApprove = (id: string) => {
    setLeaves(
      leaves.map((l) => (l.id === id ? { ...l, status: "Approved" } : l))
    );
  };

  const handleReject = (id: string) => {
    setLeaves(
      leaves.map((l) => (l.id === id ? { ...l, status: "Rejected" } : l))
    );
  };

  // Submit handlers
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emp = availableEmployees.find((item) => item.nip === formData.nip);
    const empName = emp ? emp.name : "Karyawan";

    // Calculate total days
    let daysCount = 1;
    if (formData.startDate && formData.endDate) {
      const start = new Date(formData.startDate);
      const end = new Date(formData.endDate);
      const diffTime = Math.abs(end.getTime() - start.getTime());
      daysCount = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
    }

    const formattedRequest: LeaveRequest = {
      id: modalType === "add" ? Date.now().toString() : selectedLeave?.id || "",
      nip: formData.nip,
      name: empName,
      leaveType: formData.leaveType,
      startDate: formData.startDate,
      endDate: formData.endDate,
      totalDays: daysCount,
      reason: formData.reason,
      status: formData.status,
    };

    if (modalType === "add") {
      setLeaves([formattedRequest, ...leaves]);
    } else if (modalType === "edit" && selectedLeave) {
      setLeaves(
        leaves.map((l) => (l.id === selectedLeave.id ? formattedRequest : l))
      );
    }
    setIsModalOpen(false);
  };

  const handleDelete = () => {
    if (selectedLeave) {
      setLeaves(leaves.filter((l) => l.id !== selectedLeave.id));
      setIsModalOpen(false);
      setSelectedLeave(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold font-display text-gray-900">Leave Management (Cuti)</h1>
          <p className="text-sm text-gray-500 mt-1">
            Kelola pengajuan cuti, sakit, dan izin karyawan beserta persetujuan langsung (approval).
          </p>
        </div>
        <button
          onClick={openAddModal}
          className="btn btn-emerald bg-emerald-500 hover:bg-emerald-600 border-none text-white gap-2 flex items-center justify-center self-start sm:self-auto"
        >
          <Plus className="w-5 h-5" />
          Ajukan Cuti Baru
        </button>
      </div>

      {/* Leave Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Card */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center shrink-0">
            <FileText className="w-6 h-6 text-gray-500" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-semibold block uppercase">Total Pengajuan</span>
            <span className="text-2xl font-bold text-gray-900">{totalRequests}</span>
          </div>
        </div>

        {/* Pending Card */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center shrink-0">
            <Clock className="w-6 h-6 text-amber-500" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-semibold block uppercase">Menunggu Review</span>
            <span className="text-2xl font-bold text-gray-900">{pendingRequests}</span>
          </div>
        </div>

        {/* Approved Card */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6 text-emerald-500" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-semibold block uppercase">Disetujui</span>
            <span className="text-2xl font-bold text-gray-900">{approvedRequests}</span>
          </div>
        </div>

        {/* Rejected Card */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-12 h-12 rounded-xl bg-rose-50 flex items-center justify-center shrink-0">
            <XCircle className="w-6 h-6 text-rose-500" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-semibold block uppercase">Ditolak</span>
            <span className="text-2xl font-bold text-gray-900">{rejectedRequests}</span>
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
                placeholder="Cari karyawan, jenis cuti, alasan..."
                className="input input-sm input-bordered w-full pl-9 h-10 bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Status Filter Tab Group */}
            <div className="join border border-gray-200 bg-white p-0.5 rounded-lg h-10">
              {(["All", "Pending", "Approved", "Rejected"] as const).map((status) => (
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
                    : status === "Approved"
                    ? "Disetujui"
                    : "Ditolak"}
                </button>
              ))}
            </div>
          </div>
          <div className="text-xs text-gray-500 font-medium self-end md:self-auto">
            Menampilkan <span className="text-gray-900 font-semibold">{filteredLeaves.length}</span> Pengajuan Cuti
          </div>
        </div>

        {/* Table list */}
        <div className="overflow-x-auto">
          <table className="table table-md w-full min-w-[900px] whitespace-nowrap">
            <thead>
              <tr className="border-b border-gray-100 text-gray-500 bg-gray-50/40">
                <th className="font-semibold text-xs py-4 pl-6">NIP</th>
                <th className="font-semibold text-xs py-4">NAMA KARYAWAN</th>
                <th className="font-semibold text-xs py-4">JENIS CUTI</th>
                <th className="font-semibold text-xs py-4">TANGGAL MULAI / AKHIR</th>
                <th className="font-semibold text-xs py-4">DURASI</th>
                <th className="font-semibold text-xs py-4">ALASAN</th>
                <th className="font-semibold text-xs py-4">STATUS</th>
                <th className="font-semibold text-xs py-4 pr-6 text-right">PERSETUJUAN & AKSI</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredLeaves.length > 0 ? (
                filteredLeaves.map((leave) => (
                  <tr key={leave.id} className="hover:bg-gray-50/70 transition-colors">
                    <td className="py-4 pl-6">
                      <span className="font-mono text-xs font-semibold text-gray-600 bg-gray-100 px-2 py-1 rounded">
                        {leave.nip}
                      </span>
                    </td>
                    <td className="py-4">
                      <span className="font-semibold text-gray-900 block text-sm">{leave.name}</span>
                    </td>
                    <td className="py-4 text-gray-700 text-sm font-medium">
                      {leave.leaveType}
                    </td>
                    <td className="py-4">
                      <div className="flex items-center gap-1 text-gray-600 text-xs">
                        <Calendar className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                        <span>{leave.startDate} s/d {leave.endDate}</span>
                      </div>
                    </td>
                    <td className="py-4 text-gray-800 text-sm font-semibold">
                      {leave.totalDays} Hari
                    </td>
                    <td className="py-4">
                      <span className="text-xs text-gray-400 block max-w-xs truncate" title={leave.reason}>
                        {leave.reason}
                      </span>
                    </td>
                    <td className="py-4">
                      {leave.status === "Approved" ? (
                        <span className="inline-flex text-nowrap items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Disetujui
                        </span>
                      ) : leave.status === "Rejected" ? (
                        <span className="inline-flex text-nowrap items-center gap-1 text-xs font-semibold text-rose-700 bg-rose-50 px-2.5 py-1 rounded-full">
                          <XCircle className="w-3.5 h-3.5" />
                          Ditolak
                        </span>
                      ) : (
                        <span className="inline-flex text-nowrap items-center gap-1 text-xs font-semibold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full">
                          <Clock className="w-3.5 h-3.5" />
                          Pending
                        </span>
                      )}
                    </td>
                    <td className="py-4 pr-6 text-right">
                      <div className="flex justify-end items-center gap-1.5">
                        {leave.status === "Pending" && (
                          <div className="flex gap-1 border-r border-gray-100 pr-2">
                            <button
                              onClick={() => handleApprove(leave.id)}
                              className="btn btn-square btn-ghost btn-sm text-emerald-500 hover:text-white hover:bg-emerald-500"
                              title="Setujui"
                            >
                              <ThumbsUp className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleReject(leave.id)}
                              className="btn btn-square btn-ghost btn-sm text-rose-500 hover:text-white hover:bg-rose-500"
                              title="Tolak"
                            >
                              <ThumbsDown className="w-4 h-4" />
                            </button>
                          </div>
                        )}
                        <button
                          onClick={() => openEditModal(leave)}
                          className="btn btn-square btn-ghost btn-sm text-gray-500 hover:text-emerald-600 hover:bg-emerald-50"
                          title="Edit"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => openDeleteModal(leave)}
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
                    Tidak ada pengajuan cuti yang cocok dengan pencarian Anda.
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
                  {modalType === "add" ? "Ajukan Permohonan Cuti Baru" : "Edit Pengajuan Cuti"}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700">Karyawan</span>
                    </label>
                    <select
                      className="select select-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.nip}
                      onChange={(e) => setFormData({ ...formData, nip: e.target.value })}
                      disabled={modalType === "edit"}
                    >
                      {availableEmployees.map((emp) => (
                        <option key={emp.nip} value={emp.nip}>
                          {emp.name} ({emp.nip})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700">Jenis Cuti</span>
                    </label>
                    <select
                      className="select select-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.leaveType}
                      onChange={(e) => setFormData({ ...formData, leaveType: e.target.value as any })}
                    >
                      {leaveTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700 flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-gray-400" /> Tanggal Mulai
                      </span>
                    </label>
                    <input
                      type="date"
                      required
                      className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.startDate}
                      onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                    />
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700 flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-gray-400" /> Tanggal Selesai
                      </span>
                    </label>
                    <input
                      type="date"
                      required
                      className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.endDate}
                      onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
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
                      onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                    >
                      <option value="Pending">Pending</option>
                      <option value="Approved">Setujui (Approved)</option>
                      <option value="Rejected">Tolak (Rejected)</option>
                    </select>
                  </div>
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold text-gray-700">Alasan Cuti / Izin</span>
                  </label>
                  <textarea
                    required
                    placeholder="Tulis alasan detail permohonan cuti..."
                    rows={3}
                    className="textarea textarea-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                    value={formData.reason}
                    onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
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
                  Apakah Anda yakin ingin menghapus pengajuan cuti{" "}
                  <span className="font-semibold text-gray-800">{selectedLeave?.name}</span>?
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
                    Hapus Pengajuan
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
