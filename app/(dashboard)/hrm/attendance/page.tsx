"use client";

import React, { useState } from "react";
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  CheckCircle2,
  Clock,
  UserX,
  Calendar,
  MapPin,
  X,
  Coffee,
  Check,
  AlertTriangle,
} from "lucide-react";

interface AttendanceRecord {
  id: string;
  nip: string;
  name: string;
  date: string;
  checkIn: string;
  checkOut: string;
  location: string;
  status: "Present" | "Late" | "Absent" | "Leave";
  workHours: string;
}

const initialAttendance: AttendanceRecord[] = [
  {
    id: "1",
    nip: "EMP-2022-001",
    name: "Aulia Rahman",
    date: "2026-07-01",
    checkIn: "08:15",
    checkOut: "17:05",
    location: "Kantor Pusat (WFO)",
    status: "Present",
    workHours: "8j 50m",
  },
  {
    id: "2",
    nip: "EMP-2023-014",
    name: "Siti Rahma",
    date: "2026-07-01",
    checkIn: "08:45",
    checkOut: "17:15",
    location: "Kantor Pusat (WFO)",
    status: "Late",
    workHours: "8j 30m",
  },
  {
    id: "3",
    nip: "EMP-2021-005",
    name: "Budi Santoso",
    date: "2026-07-01",
    checkIn: "08:05",
    checkOut: "17:00",
    location: "Rumah (WFH)",
    status: "Present",
    workHours: "8j 55m",
  },
  {
    id: "4",
    nip: "EMP-2024-032",
    name: "Dewi Lestari",
    date: "2026-07-01",
    checkIn: "08:00",
    checkOut: "17:00",
    location: "Kantor Pusat (WFO)",
    status: "Present",
    workHours: "9j 00m",
  },
  {
    id: "5",
    nip: "EMP-2023-088",
    name: "Ahmad Faisal",
    date: "2026-07-01",
    checkIn: "--:--",
    checkOut: "--:--",
    location: "-",
    status: "Leave",
    workHours: "0j 00m",
  },
  {
    id: "6",
    nip: "EMP-2025-010",
    name: "Zulkifli Lubis",
    date: "2026-07-01",
    checkIn: "--:--",
    checkOut: "--:--",
    location: "-",
    status: "Absent",
    workHours: "0j 00m",
  },
];

const availableEmployees = [
  { nip: "EMP-2022-001", name: "Aulia Rahman" },
  { nip: "EMP-2023-014", name: "Siti Rahma" },
  { nip: "EMP-2021-005", name: "Budi Santoso" },
  { nip: "EMP-2024-032", name: "Dewi Lestari" },
  { nip: "EMP-2023-088", name: "Ahmad Faisal" },
  { nip: "EMP-2025-010", name: "Zulkifli Lubis" },
];

export default function AttendancePage() {
  const [attendance, setAttendance] = useState<AttendanceRecord[]>(initialAttendance);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterDate, setFilterDate] = useState("2026-07-01");

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<"add" | "edit" | "delete">("add");
  const [selectedRecord, setSelectedRecord] = useState<AttendanceRecord | null>(null);

  // Form states
  const [formData, setFormData] = useState({
    nip: availableEmployees[0].nip,
    date: "2026-07-01",
    checkIn: "",
    checkOut: "",
    location: "Kantor Pusat (WFO)",
    status: "Present" as "Present" | "Late" | "Absent" | "Leave",
  });

  // Calculate stats
  const totalPresent = attendance.filter((r) => r.status === "Present").length;
  const totalLate = attendance.filter((r) => r.status === "Late").length;
  const totalAbsent = attendance.filter((r) => r.status === "Absent").length;
  const totalLeave = attendance.filter((r) => r.status === "Leave").length;

  // Filtered list
  const filteredAttendance = attendance.filter((rec) => {
    const matchesSearch =
      rec.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rec.nip.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rec.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDate = rec.date === filterDate;
    return matchesSearch && matchesDate;
  });

  // Helper to open modals
  const openAddModal = () => {
    setFormData({
      nip: availableEmployees[0].nip,
      date: filterDate,
      checkIn: "08:00",
      checkOut: "17:00",
      location: "Kantor Pusat (WFO)",
      status: "Present",
    });
    setModalType("add");
    setIsModalOpen(true);
  };

  const openEditModal = (rec: AttendanceRecord) => {
    setSelectedRecord(rec);
    setFormData({
      nip: rec.nip,
      date: rec.date,
      checkIn: rec.checkIn === "--:--" ? "" : rec.checkIn,
      checkOut: rec.checkOut === "--:--" ? "" : rec.checkOut,
      location: rec.location === "-" ? "Kantor Pusat (WFO)" : rec.location,
      status: rec.status,
    });
    setModalType("edit");
    setIsModalOpen(true);
  };

  const openDeleteModal = (rec: AttendanceRecord) => {
    setSelectedRecord(rec);
    setModalType("delete");
    setIsModalOpen(true);
  };

  // Submit handlers
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emp = availableEmployees.find((item) => item.nip === formData.nip);
    const empName = emp ? emp.name : "Karyawan";

    // Calculate mock work hours
    let hoursStr = "0j 00m";
    if (formData.checkIn && formData.checkOut && formData.status !== "Absent" && formData.status !== "Leave") {
      const [inH, inM] = formData.checkIn.split(":").map(Number);
      const [outH, outM] = formData.checkOut.split(":").map(Number);
      let diffMins = (outH * 60 + outM) - (inH * 60 + inM);
      if (diffMins < 0) diffMins += 24 * 60; // Next day checkout
      const h = Math.floor(diffMins / 60);
      const m = diffMins % 60;
      hoursStr = `${h}j ${m}m`;
    }

    const formattedRecord: AttendanceRecord = {
      id: modalType === "add" ? Date.now().toString() : selectedRecord?.id || "",
      nip: formData.nip,
      name: empName,
      date: formData.date,
      checkIn: formData.status === "Absent" || formData.status === "Leave" ? "--:--" : formData.checkIn || "--:--",
      checkOut: formData.status === "Absent" || formData.status === "Leave" ? "--:--" : formData.checkOut || "--:--",
      location: formData.status === "Absent" || formData.status === "Leave" ? "-" : formData.location,
      status: formData.status,
      workHours: hoursStr,
    };

    if (modalType === "add") {
      setAttendance([formattedRecord, ...attendance]);
    } else if (modalType === "edit" && selectedRecord) {
      setAttendance(
        attendance.map((rec) => (rec.id === selectedRecord.id ? formattedRecord : rec))
      );
    }
    setIsModalOpen(false);
  };

  const handleDelete = () => {
    if (selectedRecord) {
      setAttendance(attendance.filter((rec) => rec.id !== selectedRecord.id));
      setIsModalOpen(false);
      setSelectedRecord(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold font-display text-gray-900">Attendance (Absensi)</h1>
          <p className="text-sm text-gray-500 mt-1">
            Pantau kehadiran harian karyawan, keterlambatan, pengajuan absen, dan jam kerja efektif.
          </p>
        </div>
        <button
          onClick={openAddModal}
          className="btn btn-emerald bg-emerald-500 hover:bg-emerald-600 border-none text-white gap-2 flex items-center justify-center self-start sm:self-auto"
        >
          <Plus className="w-5 h-5" />
          Koreksi Absensi Manual
        </button>
      </div>

      {/* Attendance Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Present Card */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6 text-emerald-500" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-semibold block uppercase">Hadir Tepat Waktu</span>
            <span className="text-2xl font-bold text-gray-900">{totalPresent}</span>
          </div>
        </div>

        {/* Late Card */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center shrink-0">
            <Clock className="w-6 h-6 text-amber-500" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-semibold block uppercase">Terlambat</span>
            <span className="text-2xl font-bold text-gray-900">{totalLate}</span>
          </div>
        </div>

        {/* Leave Card */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
            <Coffee className="w-6 h-6 text-blue-500" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-semibold block uppercase">Cuti / Izin</span>
            <span className="text-2xl font-bold text-gray-900">{totalLeave}</span>
          </div>
        </div>

        {/* Absent Card */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-12 h-12 rounded-xl bg-rose-50 flex items-center justify-center shrink-0">
            <UserX className="w-6 h-6 text-rose-500" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-semibold block uppercase">Mangkir (Absen)</span>
            <span className="text-2xl font-bold text-gray-900">{totalAbsent}</span>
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
                placeholder="Cari karyawan, lokasi..."
                className="input input-sm input-bordered w-full pl-9 h-10 bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Date Input */}
            <div className="relative w-full sm:w-48">
              <span className="absolute inset-y-0 left-3 flex items-center text-gray-400">
                <Calendar className="w-4 h-4" />
              </span>
              <input
                type="date"
                className="input input-sm input-bordered w-full pl-9 h-10 bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500 font-medium"
                value={filterDate}
                onChange={(e) => setFilterDate(e.target.value)}
              />
            </div>
          </div>
          <div className="text-xs text-gray-500 font-medium self-end md:self-auto">
            Menampilkan <span className="text-gray-900 font-semibold">{filteredAttendance.length}</span> Catatan Kehadiran
          </div>
        </div>

        {/* Table list */}
        <div className="overflow-x-auto">
          <table className="table table-md w-full min-w-[850px] whitespace-nowrap">
            <thead>
              <tr className="border-b border-gray-100 text-gray-500 bg-gray-50/40">
                <th className="font-semibold text-xs py-4 pl-6">NIP</th>
                <th className="font-semibold text-xs py-4">NAMA KARYAWAN</th>
                <th className="font-semibold text-xs py-4">JAM MASUK</th>
                <th className="font-semibold text-xs py-4">JAM KELUAR</th>
                <th className="font-semibold text-xs py-4">LOKASI ABSENSI</th>
                <th className="font-semibold text-xs py-4">DURASI KERJA</th>
                <th className="font-semibold text-xs py-4">STATUS</th>
                <th className="font-semibold text-xs py-4 pr-6 text-right">AKSI</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredAttendance.length > 0 ? (
                filteredAttendance.map((rec) => (
                  <tr key={rec.id} className="hover:bg-gray-50/70 transition-colors">
                    <td className="py-4 pl-6">
                      <span className="font-mono text-xs font-semibold text-gray-600 bg-gray-100 px-2 py-1 rounded">
                        {rec.nip}
                      </span>
                    </td>
                    <td className="py-4">
                      <span className="font-semibold text-gray-900 block text-sm">{rec.name}</span>
                    </td>
                    <td className="py-4">
                      <span className={`font-mono text-sm font-semibold ${
                        rec.status === "Late" ? "text-amber-600" : rec.checkIn === "--:--" ? "text-gray-400" : "text-gray-700"
                      }`}>
                        {rec.checkIn}
                      </span>
                    </td>
                    <td className="py-4">
                      <span className={`font-mono text-sm font-semibold ${
                        rec.checkOut === "--:--" ? "text-gray-400" : "text-gray-700"
                      }`}>
                        {rec.checkOut}
                      </span>
                    </td>
                    <td className="py-4 text-gray-700 text-sm">
                      {rec.location !== "-" ? (
                        <div className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-gray-400" />
                          <span>{rec.location}</span>
                        </div>
                      ) : (
                        <span className="text-gray-400">-</span>
                      )}
                    </td>
                    <td className="py-4 font-mono text-xs text-gray-600">
                      {rec.workHours}
                    </td>
                    <td className="py-4">
                      {rec.status === "Present" ? (
                        <span className="inline-flex text-nowrap items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                          <Check className="w-3 h-3" />
                          Hadir
                        </span>
                      ) : rec.status === "Late" ? (
                        <span className="inline-flex text-nowrap items-center gap-1 text-xs font-semibold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full">
                          <Clock className="w-3 h-3" />
                          Terlambat
                        </span>
                      ) : rec.status === "Leave" ? (
                        <span className="inline-flex text-nowrap items-center gap-1 text-xs font-semibold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full">
                          <Coffee className="w-3 h-3" />
                          Cuti / Izin
                        </span>
                      ) : (
                        <span className="inline-flex text-nowrap items-center gap-1 text-xs font-semibold text-rose-700 bg-rose-50 px-2.5 py-1 rounded-full">
                          <AlertTriangle className="w-3 h-3" />
                          Mangkir
                        </span>
                      )}
                    </td>
                    <td className="py-4 pr-6 text-right">
                      <div className="flex justify-end gap-1">
                        <button
                          onClick={() => openEditModal(rec)}
                          className="btn btn-square btn-ghost btn-sm text-gray-500 hover:text-emerald-600 hover:bg-emerald-50"
                          title="Edit"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => openDeleteModal(rec)}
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
                    Tidak ada catatan absensi untuk tanggal {filterDate} atau pencarian Anda.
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
                  {modalType === "add" ? "Koreksi Absensi Manual" : "Edit Catatan Kehadiran"}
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
                      <span className="label-text font-semibold text-gray-700">Tanggal</span>
                    </label>
                    <input
                      type="date"
                      required
                      className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      disabled={modalType === "edit"}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700">Status Kehadiran</span>
                    </label>
                    <select
                      className="select select-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.status}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                    >
                      <option value="Present">Hadir Tepat Waktu</option>
                      <option value="Late">Terlambat</option>
                      <option value="Leave">Cuti / Izin</option>
                      <option value="Absent">Mangkir (Absen)</option>
                    </select>
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700">Lokasi Presensi</span>
                    </label>
                    <select
                      className="select select-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      disabled={formData.status === "Absent" || formData.status === "Leave"}
                    >
                      <option value="Kantor Pusat (WFO)">Kantor Pusat (WFO)</option>
                      <option value="Kantor Cabang (WFO)">Kantor Cabang (WFO)</option>
                      <option value="Rumah (WFH)">Rumah (WFH)</option>
                    </select>
                  </div>
                </div>

                {(formData.status === "Present" || formData.status === "Late") && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="form-control">
                      <label className="label">
                        <span className="label-text font-semibold text-gray-700">Jam Masuk (Check-In)</span>
                      </label>
                      <input
                        type="time"
                        required
                        className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                        value={formData.checkIn}
                        onChange={(e) => setFormData({ ...formData, checkIn: e.target.value })}
                      />
                    </div>

                    <div className="form-control">
                      <label className="label">
                        <span className="label-text font-semibold text-gray-700">Jam Keluar (Check-Out)</span>
                      </label>
                      <input
                        type="time"
                        required
                        className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                        value={formData.checkOut}
                        onChange={(e) => setFormData({ ...formData, checkOut: e.target.value })}
                      />
                    </div>
                  </div>
                )}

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
                  Apakah Anda yakin ingin menghapus catatan kehadiran{" "}
                  <span className="font-semibold text-gray-800">{selectedRecord?.name}</span> pada tanggal{" "}
                  <span className="font-semibold text-gray-800">{selectedRecord?.date}</span>?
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
                    Hapus Absensi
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
