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
  DollarSign,
  TrendingUp,
  Users,
  Printer,
  Download,
  CreditCard,
  Briefcase,
  Calendar,
  Clock,
} from "lucide-react";

interface PayrollRecord {
  id: string;
  nip: string;
  name: string;
  position: string;
  basicSalary: number;
  allowance: number;
  deduction: number;
  netSalary: number;
  status: "Paid" | "Pending" | "Processing";
  period: string;
}

const initialPayrolls: PayrollRecord[] = [
  {
    id: "1",
    nip: "EMP-2022-001",
    name: "Aulia Rahman",
    position: "Senior Software Engineer",
    basicSalary: 18000000,
    allowance: 2500000,
    deduction: 750000,
    netSalary: 19750000,
    status: "Paid",
    period: "Juni 2026",
  },
  {
    id: "2",
    nip: "EMP-2023-014",
    name: "Siti Rahma",
    position: "HR Manager",
    basicSalary: 15000000,
    allowance: 2000000,
    deduction: 650000,
    netSalary: 16350000,
    status: "Paid",
    period: "Juni 2026",
  },
  {
    id: "3",
    nip: "EMP-2021-005",
    name: "Budi Santoso",
    position: "Senior Software Engineer",
    basicSalary: 16000000,
    allowance: 2500000,
    deduction: 700000,
    netSalary: 17800000,
    status: "Processing",
    period: "Juni 2026",
  },
  {
    id: "4",
    nip: "EMP-2024-032",
    name: "Dewi Lestari",
    position: "Accounting Specialist",
    basicSalary: 8500000,
    allowance: 1200000,
    deduction: 350000,
    netSalary: 9350000,
    status: "Pending",
    period: "Juni 2026",
  },
  {
    id: "5",
    nip: "EMP-2023-088",
    name: "Ahmad Faisal",
    position: "Operations Supervisor",
    basicSalary: 11000000,
    allowance: 1500000,
    deduction: 450000,
    netSalary: 12050000,
    status: "Pending",
    period: "Juni 2026",
  },
];

const availableEmployees = [
  { nip: "EMP-2022-001", name: "Aulia Rahman", position: "Senior Software Engineer", salary: 18000000 },
  { nip: "EMP-2023-014", name: "Siti Rahma", position: "HR Manager", salary: 15000000 },
  { nip: "EMP-2021-005", name: "Budi Santoso", position: "Senior Software Engineer", salary: 16000000 },
  { nip: "EMP-2024-032", name: "Dewi Lestari", position: "Accounting Specialist", salary: 8500000 },
  { nip: "EMP-2023-088", name: "Ahmad Faisal", position: "Operations Supervisor", salary: 11000000 },
];

const periods = ["Juni 2026", "Mei 2026", "April 2026"];

export default function PayrollPage() {
  const [payrolls, setPayrolls] = useState<PayrollRecord[]>(initialPayrolls);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterPeriod, setFilterPeriod] = useState("Juni 2026");

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<"add" | "edit" | "delete" | "slip">("add");
  const [selectedRecord, setSelectedRecord] = useState<PayrollRecord | null>(null);

  // Form states
  const [formData, setFormData] = useState({
    nip: availableEmployees[0].nip,
    basicSalary: availableEmployees[0].salary,
    allowance: 0,
    deduction: 0,
    status: "Pending" as "Paid" | "Pending" | "Processing",
    period: "Juni 2026",
  });

  // Calculate statistics
  const totalPayrollCost = payrolls
    .filter((r) => r.status === "Paid" && r.period === filterPeriod)
    .reduce((acc, curr) => acc + curr.netSalary, 0);

  const averageNetSalary = payrolls.length > 0 
    ? payrolls.reduce((acc, curr) => acc + curr.netSalary, 0) / payrolls.length 
    : 0;

  const totalEmployeesPaid = payrolls.filter((r) => r.status === "Paid" && r.period === filterPeriod).length;
  const pendingCount = payrolls.filter((r) => r.status === "Pending" && r.period === filterPeriod).length;

  // Filtered list
  const filteredPayrolls = payrolls.filter((rec) => {
    const matchesSearch =
      rec.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rec.nip.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rec.position.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPeriod = rec.period === filterPeriod;
    return matchesSearch && matchesPeriod;
  });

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
      nip: availableEmployees[0].nip,
      basicSalary: availableEmployees[0].salary,
      allowance: 0,
      deduction: 0,
      status: "Pending",
      period: filterPeriod,
    });
    setModalType("add");
    setIsModalOpen(true);
  };

  const openEditModal = (rec: PayrollRecord) => {
    setSelectedRecord(rec);
    setFormData({
      nip: rec.nip,
      basicSalary: rec.basicSalary,
      allowance: rec.allowance,
      deduction: rec.deduction,
      status: rec.status,
      period: rec.period,
    });
    setModalType("edit");
    setIsModalOpen(true);
  };

  const openDeleteModal = (rec: PayrollRecord) => {
    setSelectedRecord(rec);
    setModalType("delete");
    setIsModalOpen(true);
  };

  const openSlipModal = (rec: PayrollRecord) => {
    setSelectedRecord(rec);
    setModalType("slip");
    setIsModalOpen(true);
  };

  // Quick process paid handler
  const handleQuickPay = (id: string) => {
    setPayrolls(
      payrolls.map((r) => (r.id === id ? { ...r, status: "Paid" } : r))
    );
  };

  // Submit handlers
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emp = availableEmployees.find((item) => item.nip === formData.nip);
    const empName = emp ? emp.name : "Karyawan";
    const empPos = emp ? emp.position : "Staff";

    const basic = Number(formData.basicSalary) || 0;
    const allowance = Number(formData.allowance) || 0;
    const deduction = Number(formData.deduction) || 0;
    const net = basic + allowance - deduction;

    const formattedRecord: PayrollRecord = {
      id: modalType === "add" ? Date.now().toString() : selectedRecord?.id || "",
      nip: formData.nip,
      name: empName,
      position: empPos,
      basicSalary: basic,
      allowance: allowance,
      deduction: deduction,
      netSalary: net,
      status: formData.status,
      period: formData.period,
    };

    if (modalType === "add") {
      setPayrolls([formattedRecord, ...payrolls]);
    } else if (modalType === "edit" && selectedRecord) {
      setPayrolls(
        payrolls.map((r) => (r.id === selectedRecord.id ? formattedRecord : r))
      );
    }
    setIsModalOpen(false);
  };

  const handleDelete = () => {
    if (selectedRecord) {
      setPayrolls(payrolls.filter((r) => r.id !== selectedRecord.id));
      setIsModalOpen(false);
      setSelectedRecord(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold font-display text-gray-900">Payroll (Penggajian)</h1>
          <p className="text-sm text-gray-500 mt-1">
            Kelola rincian slip gaji, tunjangan jabatan, potongan pajak, BPJS, dan status pembayaran gaji bulanan.
          </p>
        </div>
        <button
          onClick={openAddModal}
          className="btn btn-emerald bg-emerald-500 hover:bg-emerald-600 border-none text-white gap-2 flex items-center justify-center self-start sm:self-auto"
        >
          <Plus className="w-5 h-5" />
          Proses Gaji Baru
        </button>
      </div>

      {/* Payroll Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Cost Card */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
            <DollarSign className="w-6 h-6 text-emerald-500" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-semibold block uppercase">Total Gaji Terbayar</span>
            <span className="text-lg sm:text-xl font-bold text-gray-900">{formatRupiah(totalPayrollCost)}</span>
          </div>
        </div>

        {/* Average Net Salary Card */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
            <TrendingUp className="w-6 h-6 text-blue-500" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-semibold block uppercase">Rata-rata Gaji Bersih</span>
            <span className="text-lg sm:text-xl font-bold text-gray-900">{formatRupiah(averageNetSalary)}</span>
          </div>
        </div>

        {/* Paid Count Card */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
            <Users className="w-6 h-6 text-emerald-500" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-semibold block uppercase">Karyawan Terbayar</span>
            <span className="text-2xl font-bold text-gray-900">{totalEmployeesPaid} Karyawan</span>
          </div>
        </div>

        {/* Pending Payroll Card */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center shrink-0">
            <CreditCard className="w-6 h-6 text-amber-500" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-semibold block uppercase">Belum Diproses</span>
            <span className="text-2xl font-bold text-gray-900">{pendingCount} Karyawan</span>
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
                placeholder="Cari NIP, nama, atau jabatan..."
                className="input input-sm input-bordered w-full pl-9 h-10 bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Period Dropdown Filter */}
            <div className="relative w-full sm:w-48">
              <select
                className="select select-bordered select-sm w-full h-10 bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500 font-medium"
                value={filterPeriod}
                onChange={(e) => setFilterPeriod(e.target.value)}
              >
                {periods.map((p) => (
                  <option key={p} value={p}>
                    Periode: {p}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="text-xs text-gray-500 font-medium self-end md:self-auto">
            Menampilkan <span className="text-gray-900 font-semibold">{filteredPayrolls.length}</span> Entri Gaji
          </div>
        </div>

        {/* Table list */}
        <div className="overflow-x-auto">
          <table className="table table-md w-full min-w-[950px] whitespace-nowrap">
            <thead>
              <tr className="border-b border-gray-100 text-gray-500 bg-gray-50/40">
                <th className="font-semibold text-xs py-4 pl-6">NIP</th>
                <th className="font-semibold text-xs py-4">NAMA KARYAWAN</th>
                <th className="font-semibold text-xs py-4">GAJI POKOK</th>
                <th className="font-semibold text-xs py-4">TUNJANGAN</th>
                <th className="font-semibold text-xs py-4">POTONGAN</th>
                <th className="font-semibold text-xs py-4">GAJI BERSIH</th>
                <th className="font-semibold text-xs py-4">STATUS</th>
                <th className="font-semibold text-xs py-4 pr-6 text-right">AKSI</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredPayrolls.length > 0 ? (
                filteredPayrolls.map((rec) => (
                  <tr key={rec.id} className="hover:bg-gray-50/70 transition-colors">
                    <td className="py-4 pl-6">
                      <span className="font-mono text-xs font-semibold text-gray-600 bg-gray-100 px-2 py-1 rounded">
                        {rec.nip}
                      </span>
                    </td>
                    <td className="py-4">
                      <div>
                        <span className="font-semibold text-gray-900 block text-sm">{rec.name}</span>
                        <span className="text-xs text-gray-400 block mt-0.5">{rec.position}</span>
                      </div>
                    </td>
                    <td className="py-4 text-gray-700 text-sm font-medium">
                      {formatRupiah(rec.basicSalary)}
                    </td>
                    <td className="py-4 text-emerald-600 text-sm font-medium">
                      + {formatRupiah(rec.allowance)}
                    </td>
                    <td className="py-4 text-rose-600 text-sm font-medium">
                      - {formatRupiah(rec.deduction)}
                    </td>
                    <td className="py-4 text-gray-900 text-sm font-bold">
                      {formatRupiah(rec.netSalary)}
                    </td>
                    <td className="py-4">
                      {rec.status === "Paid" ? (
                        <span className="inline-flex text-nowrap items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Terbayar
                        </span>
                      ) : rec.status === "Processing" ? (
                        <span className="inline-flex text-nowrap items-center gap-1 text-xs font-semibold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full animate-pulse">
                          <Clock className="w-3.5 h-3.5 animate-spin" />
                          Memproses
                        </span>
                      ) : (
                        <span className="inline-flex text-nowrap items-center gap-1 text-xs font-semibold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full">
                          <XCircle className="w-3.5 h-3.5 text-amber-500" />
                          Pending
                        </span>
                      )}
                    </td>
                    <td className="py-4 pr-6 text-right">
                      <div className="flex justify-end items-center gap-1">
                        {rec.status === "Pending" && (
                          <button
                            onClick={() => handleQuickPay(rec.id)}
                            className="btn btn-sm btn-ghost text-emerald-600 hover:bg-emerald-50 font-semibold px-2"
                            title="Bayar Gaji"
                          >
                            Proses Bayar
                          </button>
                        )}
                        <button
                          onClick={() => openSlipModal(rec)}
                          className="btn btn-square btn-ghost btn-sm text-gray-500 hover:text-blue-600 hover:bg-blue-50"
                          title="Cetak Slip Gaji"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => openEditModal(rec)}
                          className="btn btn-square btn-ghost btn-sm text-gray-500 hover:text-emerald-600 hover:bg-emerald-50"
                          title="Edit Komponen"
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
                    Tidak ada catatan penggajian untuk periode {filterPeriod} atau pencarian Anda.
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

            {modalType === "slip" && selectedRecord ? (
              // SALARY SLIP PRINT / PREVIEW MODAL
              <div className="space-y-6">
                <div className="text-center border-b border-gray-100 pb-4">
                  <h3 className="text-lg font-bold text-gray-900 font-display">SLIP GAJI KARYAWAN</h3>
                  <span className="text-xs text-gray-400 block mt-1 uppercase font-semibold">
                    Periode: {selectedRecord.period}
                  </span>
                </div>

                {/* Company details */}
                <div className="flex justify-between items-start text-xs text-gray-600">
                  <div>
                    <span className="font-bold text-gray-800 block text-sm">PT Sinergi Nusantara Raya</span>
                    <span>Noble House Lt. 32, Mega Kuningan</span>
                    <span className="block mt-0.5">Jakarta Selatan, DKI Jakarta</span>
                  </div>
                  <div className="text-right">
                    <span className="font-mono text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
                      NIP: {selectedRecord.nip}
                    </span>
                  </div>
                </div>

                {/* Employee details */}
                <div className="grid grid-cols-2 gap-4 border-t border-b border-gray-100 py-3 text-xs">
                  <div>
                    <span className="text-gray-400 block uppercase font-semibold">Nama Karyawan</span>
                    <span className="text-gray-800 font-semibold text-sm">{selectedRecord.name}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block uppercase font-semibold">Jabatan</span>
                    <span className="text-gray-800 font-semibold text-sm">{selectedRecord.position}</span>
                  </div>
                </div>

                {/* Calculation breakdown */}
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between items-center py-1">
                    <span className="text-gray-600">Gaji Pokok</span>
                    <span className="text-gray-800 font-semibold">{formatRupiah(selectedRecord.basicSalary)}</span>
                  </div>
                  <div className="flex justify-between items-center py-1 text-emerald-600">
                    <span>Tunjangan Jabatan & Operasional</span>
                    <span className="font-semibold">+ {formatRupiah(selectedRecord.allowance)}</span>
                  </div>
                  <div className="flex justify-between items-center py-1 text-rose-600 border-b border-gray-100 pb-2">
                    <span>Potongan BPJS & Pajak PPh 21</span>
                    <span className="font-semibold">- {formatRupiah(selectedRecord.deduction)}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 bg-emerald-50 px-3 rounded-lg font-bold text-emerald-800">
                    <span>Total Diterima (Take Home Pay)</span>
                    <span>{formatRupiah(selectedRecord.netSalary)}</span>
                  </div>
                </div>

                {/* Slip Signatures */}
                <div className="flex justify-between items-end pt-8 text-[11px] text-gray-500">
                  <div className="text-center w-28">
                    <span>Penerima,</span>
                    <div className="h-12"></div>
                    <span className="font-semibold text-gray-800 underline block">{selectedRecord.name}</span>
                  </div>
                  <div className="text-center w-28">
                    <span>HR Manager,</span>
                    <div className="h-12"></div>
                    <span className="font-semibold text-gray-800 underline block">Siti Rahma</span>
                  </div>
                </div>

                {/* Print button footer */}
                <div className="modal-action flex justify-end gap-2 pt-4 border-t border-gray-100">
                  <button
                    onClick={() => window.print()}
                    className="btn btn-sm btn-ghost text-gray-500 border border-gray-200 hover:bg-gray-50 gap-1.5"
                  >
                    <Printer className="w-4 h-4" /> Cetak Slip
                  </button>
                  <button
                    onClick={() => setIsModalOpen(false)}
                    className="btn btn-sm bg-emerald-500 hover:bg-emerald-600 text-white border-none"
                  >
                    Tutup
                  </button>
                </div>
              </div>
            ) : modalType !== "delete" ? (
              // ADD / EDIT FORM MODAL
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-lg font-bold font-display text-gray-900">
                  {modalType === "add" ? "Proses Penggajian Karyawan" : "Edit Komponen Gaji"}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700">Karyawan</span>
                    </label>
                    <select
                      className="select select-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.nip}
                      onChange={(e) => {
                        const selectedNip = e.target.value;
                        const emp = availableEmployees.find((item) => item.nip === selectedNip);
                        setFormData({
                          ...formData,
                          nip: selectedNip,
                          basicSalary: emp ? emp.salary : 0,
                        });
                      }}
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
                      <span className="label-text font-semibold text-gray-700">Periode</span>
                    </label>
                    <select
                      className="select select-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.period}
                      onChange={(e) => setFormData({ ...formData, period: e.target.value })}
                      disabled={modalType === "edit"}
                    >
                      {periods.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700">Gaji Pokok (Rupiah)</span>
                    </label>
                    <input
                      type="number"
                      required
                      className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.basicSalary}
                      onChange={(e) => setFormData({ ...formData, basicSalary: Number(e.target.value) || 0 })}
                    />
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700">Tunjangan (Rupiah)</span>
                    </label>
                    <input
                      type="number"
                      required
                      className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.allowance}
                      onChange={(e) => setFormData({ ...formData, allowance: Number(e.target.value) || 0 })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700">Potongan BPJS/Pajak (Rupiah)</span>
                    </label>
                    <input
                      type="number"
                      required
                      className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.deduction}
                      onChange={(e) => setFormData({ ...formData, deduction: Number(e.target.value) || 0 })}
                    />
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700">Status Pembayaran</span>
                    </label>
                    <select
                      className="select select-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.status}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                    >
                      <option value="Pending">Pending</option>
                      <option value="Processing">Proses Transfer</option>
                      <option value="Paid">Terbayar</option>
                    </select>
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
                    {modalType === "add" ? "Proses Gaji" : "Simpan Perubahan"}
                  </button>
                </div>
              </form>
            ) : (
              // DELETE CONFIRMATION MODAL
              <div className="space-y-4">
                <h3 className="text-lg font-bold font-display text-gray-900">Konfirmasi Hapus</h3>
                <p className="text-sm text-gray-500">
                  Apakah Anda yakin ingin menghapus catatan gaji karyawan{" "}
                  <span className="font-semibold text-gray-800">{selectedRecord?.name}</span> periode{" "}
                  <span className="font-semibold text-gray-800">{selectedRecord?.period}</span>?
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
                    Hapus Catatan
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
