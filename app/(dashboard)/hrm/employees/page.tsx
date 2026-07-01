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
  User,
  Mail,
  Phone,
  Building,
  Briefcase,
  Calendar,
  MapPin,
} from "lucide-react";

interface Employee {
  id: string;
  nip: string;
  name: string;
  email: string;
  phone: string;
  department: string;
  position: string;
  branch: string;
  joinDate: string;
  status: "Active" | "Inactive" | "Suspended";
  address?: string;
  avatarSeed?: string;
  avatarUrl?: string;
}

const initialEmployees: Employee[] = [
  {
    id: "1",
    nip: "EMP-2022-001",
    name: "Aulia Rahman",
    email: "aulia.rahman@nimbus.io",
    phone: "+62 812 3456 7890",
    department: "Information Technology",
    position: "Senior Software Engineer",
    branch: "Cabang Jakarta Pusat",
    joinDate: "2022-02-15",
    status: "Active",
    address: "Jl. Sudirman No. 10, Jakarta Selatan",
    avatarSeed: "aulia",
  },
  {
    id: "2",
    nip: "EMP-2023-014",
    name: "Siti Rahma",
    email: "siti.rahma@nimbus.io",
    phone: "+62 821 9876 5432",
    department: "Human Resources Department",
    position: "HR Manager",
    branch: "Cabang Jakarta Pusat",
    joinDate: "2023-05-10",
    status: "Active",
    address: "Jl. Gatot Subroto Kav. 23, Jakarta Selatan",
    avatarSeed: "siti",
  },
  {
    id: "3",
    nip: "EMP-2021-005",
    name: "Budi Santoso",
    email: "budi.santoso@nimbus.io",
    phone: "+62 856 1122 3344",
    department: "Information Technology",
    position: "Senior Software Engineer",
    branch: "Cabang Bandung Dago",
    joinDate: "2021-08-01",
    status: "Active",
    address: "Jl. Dago No. 120, Bandung",
    avatarSeed: "budi",
  },
  {
    id: "4",
    nip: "EMP-2024-032",
    name: "Dewi Lestari",
    email: "dewi.lestari@nimbus.io",
    phone: "+62 878 5566 7788",
    department: "Finance & Accounting",
    position: "Accounting Specialist",
    branch: "Cabang Surabaya Gubeng",
    joinDate: "2024-01-15",
    status: "Active",
    address: "Jl. Gubeng Kertajaya No. 5, Surabaya",
    avatarSeed: "dewi",
  },
  {
    id: "5",
    nip: "EMP-2023-088",
    name: "Ahmad Faisal",
    email: "ahmad.faisal@nimbus.io",
    phone: "+62 811 4455 6677",
    department: "Operations",
    position: "Operations Supervisor",
    branch: "Cabang Jakarta Pusat",
    joinDate: "2023-11-20",
    status: "Inactive",
    address: "Jl. Kemang Raya No. 42, Jakarta Selatan",
    avatarSeed: "ahmad",
  },
];

const availableDepartments = [
  "Human Resources Department",
  "Information Technology",
  "Finance & Accounting",
  "Marketing & Sales",
  "Operations",
];

const availablePositions = [
  "HR Manager",
  "Senior Software Engineer",
  "Accounting Specialist",
  "Marketing Executive",
  "Operations Supervisor",
];

const availableBranches = [
  "Cabang Jakarta Pusat",
  "Cabang Bandung Dago",
  "Cabang Surabaya Gubeng",
];

export default function EmployeesPage() {
  const [employees, setEmployees] = useState<Employee[]>(initialEmployees);
  const [searchQuery, setSearchQuery] = useState("");

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<"add" | "edit" | "delete" | "view">("add");
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);

  // Form states
  const [formData, setFormData] = useState({
    nip: "",
    name: "",
    email: "",
    phone: "",
    department: availableDepartments[0],
    position: availablePositions[0],
    branch: availableBranches[0],
    joinDate: "",
    status: "Active" as "Active" | "Inactive" | "Suspended",
    address: "",
    avatarUrl: "",
  });

  // Filtered list
  const filteredEmployees = employees.filter((emp) =>
    emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    emp.nip.toLowerCase().includes(searchQuery.toLowerCase()) ||
    emp.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
    emp.position.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Open modal helpers
  const openAddModal = () => {
    setFormData({
      nip: `EMP-${new Date().getFullYear()}-${String(employees.length + 1).padStart(3, "0")}`,
      name: "",
      email: "",
      phone: "",
      department: availableDepartments[0],
      position: availablePositions[0],
      branch: availableBranches[0],
      joinDate: new Date().toISOString().split("T")[0],
      status: "Active",
      address: "",
      avatarUrl: "",
    });
    setModalType("add");
    setIsModalOpen(true);
  };

  const openEditModal = (emp: Employee) => {
    setSelectedEmployee(emp);
    setFormData({
      nip: emp.nip,
      name: emp.name,
      email: emp.email,
      phone: emp.phone,
      department: emp.department,
      position: emp.position,
      branch: emp.branch,
      joinDate: emp.joinDate,
      status: emp.status,
      address: emp.address || "",
      avatarUrl: emp.avatarUrl || "",
    });
    setModalType("edit");
    setIsModalOpen(true);
  };

  const openDeleteModal = (emp: Employee) => {
    setSelectedEmployee(emp);
    setModalType("delete");
    setIsModalOpen(true);
  };

  const openViewModal = (emp: Employee) => {
    setSelectedEmployee(emp);
    setModalType("view");
    setIsModalOpen(true);
  };

  // Submit handlers
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (modalType === "add") {
      const newEmp: Employee = {
        id: Date.now().toString(),
        avatarSeed: formData.name.split(" ")[0].toLowerCase(),
        ...formData,
      };
      setEmployees([newEmp, ...employees]);
    } else if (modalType === "edit" && selectedEmployee) {
      setEmployees(
        employees.map((emp) =>
          emp.id === selectedEmployee.id ? { ...emp, ...formData } : emp
        )
      );
    }
    setIsModalOpen(false);
  };

  const handleDelete = () => {
    if (selectedEmployee) {
      setEmployees(employees.filter((emp) => emp.id !== selectedEmployee.id));
      setIsModalOpen(false);
      setSelectedEmployee(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold font-display text-gray-900">Employees (Karyawan)</h1>
          <p className="text-sm text-gray-500 mt-1">
            Kelola data induk karyawan, informasi penempatan, jabatan, serta riwayat tanggal mulai bekerja.
          </p>
        </div>
        <button
          onClick={openAddModal}
          className="btn btn-emerald bg-emerald-500 hover:bg-emerald-600 border-none text-white gap-2 flex items-center justify-center self-start sm:self-auto"
        >
          <Plus className="w-5 h-5" />
          Tambah Karyawan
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
              placeholder="Cari NIP, nama, departemen, atau jabatan..."
              className="input input-sm input-bordered w-full pl-9 h-10 bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="text-xs text-gray-500 font-medium self-end sm:self-auto">
            Menampilkan <span className="text-gray-900 font-semibold">{filteredEmployees.length}</span> Karyawan
          </div>
        </div>

        {/* Table list */}
        <div className="overflow-x-auto">
          <table className="table table-md w-full min-w-[950px] whitespace-nowrap">
            <thead>
              <tr className="border-b border-gray-100 text-gray-500 bg-gray-50/40">
                <th className="font-semibold text-xs py-4 pl-6">NIP</th>
                <th className="font-semibold text-xs py-4">NAMA KARYAWAN</th>
                <th className="font-semibold text-xs py-4">DEPARTEMEN & JABATAN</th>
                <th className="font-semibold text-xs py-4">CABANG</th>
                <th className="font-semibold text-xs py-4">TANGGAL MASUK</th>
                <th className="font-semibold text-xs py-4">STATUS</th>
                <th className="font-semibold text-xs py-4 pr-6 text-right">AKSI</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredEmployees.length > 0 ? (
                filteredEmployees.map((emp) => (
                  <tr key={emp.id} className="hover:bg-gray-50/70 transition-colors">
                    <td className="py-4 pl-6">
                      <span className="font-mono text-sm font-semibold text-gray-600 bg-gray-100 px-2 py-1 rounded">
                        {emp.nip}
                      </span>
                    </td>
                    <td className="py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full overflow-hidden bg-emerald-100 border border-emerald-200 flex items-center justify-center shrink-0">
                          <img
                            src={emp.avatarUrl || `https://picsum.photos/seed/${emp.avatarSeed || emp.id}/80/80.jpg`}
                            alt={emp.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <span className="font-semibold text-gray-900 block text-sm">{emp.name}</span>
                          <span className="text-xs text-gray-400 block mt-0.5">{emp.email}</span>
                        </div>
                      </div>
                    </td>
                    <td className="py-4">
                      <div>
                        <span className="font-medium text-gray-800 text-sm block">{emp.position}</span>
                        <span className="text-xs text-gray-400 block mt-0.5">{emp.department}</span>
                      </div>
                    </td>
                    <td className="py-4 text-gray-700 text-sm">
                      <div className="flex items-center gap-1.5">
                        <Building className="w-4 h-4 text-gray-400" />
                        <span>{emp.branch}</span>
                      </div>
                    </td>
                    <td className="py-4 text-gray-600 text-sm">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        <span>{emp.joinDate}</span>
                      </div>
                    </td>
                    <td className="py-4">
                      {emp.status === "Active" ? (
                        <span className="inline-flex text-nowrap items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Aktif
                        </span>
                      ) : emp.status === "Suspended" ? (
                        <span className="inline-flex text-nowrap items-center gap-1 text-xs font-semibold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full">
                          <XCircle className="w-3.5 h-3.5 text-amber-500" />
                          Ditangguhkan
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
                          onClick={() => openViewModal(emp)}
                          className="btn btn-square btn-ghost btn-sm text-gray-500 hover:text-blue-600 hover:bg-blue-50"
                          title="Detail / View"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => openEditModal(emp)}
                          className="btn btn-square btn-ghost btn-sm text-gray-500 hover:text-emerald-600 hover:bg-emerald-50"
                          title="Edit"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => openDeleteModal(emp)}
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
                  <td colSpan={7} className="text-center py-12 text-gray-400 text-sm">
                    Tidak ada data karyawan yang cocok dengan pencarian Anda.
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

            {modalType === "view" && selectedEmployee ? (
              // DETAIL VIEW MODAL
              <div className="space-y-5">
                <div className="flex items-center gap-3.5 border-b border-gray-100 pb-4">
                  <div className="w-14 h-14 rounded-full overflow-hidden bg-emerald-100 border border-emerald-200 flex items-center justify-center shrink-0">
                    <img
                      src={selectedEmployee.avatarUrl || `https://picsum.photos/seed/${selectedEmployee.avatarSeed || selectedEmployee.id}/120/120.jpg`}
                      alt={selectedEmployee.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">{selectedEmployee.name}</h3>
                    <span className="font-mono text-xs font-semibold text-gray-500 bg-gray-100 px-2 py-0.5 rounded mt-1 inline-block">
                      {selectedEmployee.nip}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div className="space-y-1.5">
                    <span className="text-xs text-gray-400 block uppercase font-semibold">Email</span>
                    <span className="text-gray-800 flex items-center gap-1.5">
                      <Mail className="w-4 h-4 text-gray-400" /> {selectedEmployee.email}
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    <span className="text-xs text-gray-400 block uppercase font-semibold">No. Telepon</span>
                    <span className="text-gray-800 flex items-center gap-1.5">
                      <Phone className="w-4 h-4 text-gray-400" /> {selectedEmployee.phone}
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    <span className="text-xs text-gray-400 block uppercase font-semibold">Departemen</span>
                    <span className="text-gray-800 flex items-center gap-1.5">
                      <Building className="w-4 h-4 text-gray-400" /> {selectedEmployee.department}
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    <span className="text-xs text-gray-400 block uppercase font-semibold">Jabatan</span>
                    <span className="text-gray-800 flex items-center gap-1.5">
                      <Briefcase className="w-4 h-4 text-gray-400" /> {selectedEmployee.position}
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    <span className="text-xs text-gray-400 block uppercase font-semibold">Penempatan Cabang</span>
                    <span className="text-gray-800 flex items-center gap-1.5">
                      <Building className="w-4 h-4 text-gray-400" /> {selectedEmployee.branch}
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    <span className="text-xs text-gray-400 block uppercase font-semibold">Tanggal Bergabung</span>
                    <span className="text-gray-800 flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-gray-400" /> {selectedEmployee.joinDate}
                    </span>
                  </div>
                  <div className="space-y-1.5 sm:col-span-2">
                    <span className="text-xs text-gray-400 block uppercase font-semibold">Status Keaktifan</span>
                    <div>
                      {selectedEmployee.status === "Active" ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Aktif
                        </span>
                      ) : selectedEmployee.status === "Suspended" ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full">
                          <XCircle className="w-3.5 h-3.5 text-amber-500" /> Ditangguhkan
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-gray-600 bg-gray-100 px-2.5 py-1 rounded-full">
                          <XCircle className="w-3.5 h-3.5 text-gray-400" /> Non-aktif
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="space-y-1.5 sm:col-span-2">
                    <span className="text-xs text-gray-400 block uppercase font-semibold">Alamat Rumah</span>
                    <span className="text-gray-800 flex items-start gap-1.5 leading-relaxed">
                      <MapPin className="w-4.5 h-4.5 text-gray-400 mt-0.5 shrink-0" />
                      {selectedEmployee.address || "Belum diisi"}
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
                  {modalType === "add" ? "Tambah Karyawan Baru" : "Edit Karyawan"}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700">NIP (Nomor Induk Pegawai)</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: EMP-2026-001"
                      className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.nip}
                      onChange={(e) => setFormData({ ...formData, nip: e.target.value.toUpperCase() })}
                    />
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700">Nama Lengkap</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Nama lengkap beserta gelar"
                      className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700 flex items-center gap-1">
                        <Mail className="w-3.5 h-3.5 text-gray-400" /> Email Karyawan
                      </span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="Contoh: nama@nimbus.io"
                      className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700 flex items-center gap-1">
                        <Phone className="w-3.5 h-3.5 text-gray-400" /> No. Telepon
                      </span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: +62 8xx"
                      className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700">Departemen</span>
                    </label>
                    <select
                      className="select select-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.department}
                      onChange={(e) => setFormData({ ...formData, department: e.target.value })}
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
                      <span className="label-text font-semibold text-gray-700">Jabatan</span>
                    </label>
                    <select
                      className="select select-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.position}
                      onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                    >
                      {availablePositions.map((pos) => (
                        <option key={pos} value={pos}>
                          {pos}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700">Penempatan Cabang</span>
                    </label>
                    <select
                      className="select select-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.branch}
                      onChange={(e) => setFormData({ ...formData, branch: e.target.value })}
                    >
                      {availableBranches.map((br) => (
                        <option key={br} value={br}>
                          {br}
                        </option>
                      ))}
                    </select>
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
                      <option value="Suspended">Ditangguhkan</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="form-control sm:col-span-2">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700 flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-gray-400" /> Tanggal Bergabung
                      </span>
                    </label>
                    <input
                      type="date"
                      required
                      className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.joinDate}
                      onChange={(e) => setFormData({ ...formData, joinDate: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold text-gray-700">Foto Profil</span>
                  </label>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full overflow-hidden bg-emerald-100 border border-emerald-200 flex items-center justify-center shrink-0">
                      {formData.avatarUrl ? (
                        <img
                          src={formData.avatarUrl}
                          alt="Preview"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="text-emerald-700 font-semibold text-sm uppercase">
                          {formData.name ? formData.name.substring(0, 2) : "EM"}
                        </div>
                      )}
                    </div>
                    <input
                      type="file"
                      accept="image/*"
                      className="file-input file-input-bordered file-input-xs w-full bg-white text-gray-800 focus:outline-none focus:border-emerald-500"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onloadend = () => {
                            setFormData({
                              ...formData,
                              avatarUrl: reader.result as string,
                            });
                          };
                          reader.readAsDataURL(file);
                        }
                      }}
                    />
                  </div>
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold text-gray-700">Alamat Tempat Tinggal</span>
                  </label>
                  <textarea
                    placeholder="Tulis alamat tempat tinggal domisili saat ini..."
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
              // DELETE CONFIRMATION MODAL
              <div className="space-y-4">
                <h3 className="text-lg font-bold font-display text-gray-900">Konfirmasi Hapus</h3>
                <p className="text-sm text-gray-500">
                  Apakah Anda yakin ingin menghapus data karyawan{" "}
                  <span className="font-semibold text-gray-800">{selectedEmployee?.name} ({selectedEmployee?.nip})</span>?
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
                    Hapus Karyawan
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
