"use client";

import React, { useState } from "react";
import {
  Building2,
  Mail,
  Phone,
  Globe,
  MapPin,
  FileText,
  Camera,
  Save,
  Award,
  Compass,
  CheckCircle,
} from "lucide-react";

export default function CompanyProfilePage() {
  const [activeTab, setActiveTab] = useState<"general" | "contact" | "legal" | "vision">("general");
  const [showToast, setShowToast] = useState(false);

  // Form states
  const [companyInfo, setCompanyInfo] = useState({
    name: "PT Sinergi Nusantara Raya",
    brandName: "Nimbus Enterprise Hub",
    industry: "Teknologi Informasi & Software",
    foundedDate: "2020-05-12",
    employeeSize: "150-250 Karyawan",
    website: "https://nimbus-enterprise.com",
    email: "info@nimbus-enterprise.com",
    phone: "+62 21 8899 7766",
    address: "Noble House Lt. 32, Lingkar Mega Kuningan, Setiabudi",
    city: "Jakarta Selatan",
    province: "DKI Jakarta",
    postalCode: "12950",
    npwp: "01.234.567.8-012.000",
    nib: "9120001234567",
    taxAddress: "Noble House Lt. 32, Lingkar Mega Kuningan, Setiabudi, Jakarta Selatan",
    vision: "Menjadi mitra digital utama bagi transformasi bisnis enterprise di Asia Tenggara melalui solusi teknologi terintegrasi.",
    mission: "Menghadirkan platform ERP modular yang andal, menyederhanakan manajemen operasional perusahaan, dan mendorong efisiensi bisnis berbasis data.",
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 3000);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto relative">
      {/* Toast Notification */}
      {showToast && (
        <div className="toast toast-top toast-end z-50">
          <div className="alert alert-success bg-emerald-500 border-none text-white shadow-lg flex items-center gap-2">
            <CheckCircle className="w-5 h-5" />
            <span>Profil Perusahaan berhasil disimpan!</span>
          </div>
        </div>
      )}

      {/* Header Banner & Logo Card */}
      <div className="bg-white border border-gray-100 rounded-2xl shadow-xs overflow-hidden">
        <div className="h-32 sm:h-48 bg-gradient-to-r from-emerald-500 to-cyan-500 relative">
          <div className="absolute inset-0 bg-black/10"></div>
        </div>
        <div className="p-6 pt-0 relative flex flex-col sm:flex-row items-center sm:items-end gap-5 -mt-10 sm:-mt-16">
          <div className="relative group shrink-0">
            <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-2xl bg-white p-2 border border-gray-100 shadow-md overflow-hidden flex items-center justify-center">
              <div className="w-full h-full rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-400 flex items-center justify-center">
                <Building2 className="w-10 h-10 sm:w-14 sm:h-14 text-white" />
              </div>
            </div>
            <button className="absolute bottom-1 right-1 bg-white hover:bg-gray-50 border border-gray-200 text-gray-700 p-1.5 rounded-lg shadow-sm transition-transform hover:scale-105">
              <Camera className="w-4 h-4 text-gray-500" />
            </button>
          </div>

          <div className="text-center sm:text-left flex-1 pb-2">
            <h1 className="text-xl sm:text-2xl font-bold font-display text-gray-900">{companyInfo.name}</h1>
            <p className="text-sm text-gray-500 mt-1 flex flex-col sm:flex-row sm:items-center justify-center sm:justify-start gap-2">
              <span className="font-semibold text-emerald-600">{companyInfo.brandName}</span>
              <span className="hidden sm:inline text-gray-300">•</span>
              <span>{companyInfo.industry}</span>
            </p>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex border-b border-gray-200 overflow-x-auto no-scrollbar gap-2">
        <button
          onClick={() => setActiveTab("general")}
          className={`pb-3 px-4 font-semibold text-sm transition-all border-b-2 whitespace-nowrap ${
            activeTab === "general"
              ? "border-emerald-500 text-emerald-600"
              : "border-transparent text-gray-400 hover:text-gray-600"
          }`}
        >
          Informasi Umum
        </button>
        <button
          onClick={() => setActiveTab("contact")}
          className={`pb-3 px-4 font-semibold text-sm transition-all border-b-2 whitespace-nowrap ${
            activeTab === "contact"
              ? "border-emerald-500 text-emerald-600"
              : "border-transparent text-gray-400 hover:text-gray-600"
          }`}
        >
          Alamat & Kontak
        </button>
        <button
          onClick={() => setActiveTab("legal")}
          className={`pb-3 px-4 font-semibold text-sm transition-all border-b-2 whitespace-nowrap ${
            activeTab === "legal"
              ? "border-emerald-500 text-emerald-600"
              : "border-transparent text-gray-400 hover:text-gray-600"
          }`}
        >
          Legalitas & Perpajakan
        </button>
        <button
          onClick={() => setActiveTab("vision")}
          className={`pb-3 px-4 font-semibold text-sm transition-all border-b-2 whitespace-nowrap ${
            activeTab === "vision"
              ? "border-emerald-500 text-emerald-600"
              : "border-transparent text-gray-400 hover:text-gray-600"
          }`}
        >
          Visi & Misi
        </button>
      </div>

      {/* Form Content */}
      <form onSubmit={handleSave} className="bg-white border border-gray-100 rounded-2xl shadow-xs p-6 space-y-6">
        {activeTab === "general" && (
          <div className="space-y-6">
            <div className="flex items-center gap-2 border-b border-gray-50 pb-3">
              <Building2 className="w-5 h-5 text-emerald-500" />
              <h2 className="text-base font-bold text-gray-900">Informasi Umum Perusahaan</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="form-control">
                <label className="label pt-0">
                  <span className="label-text font-semibold text-gray-700">Nama Resmi Perusahaan</span>
                </label>
                <input
                  type="text"
                  required
                  className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                  value={companyInfo.name}
                  onChange={(e) => setCompanyInfo({ ...companyInfo, name: e.target.value })}
                />
              </div>

              <div className="form-control">
                <label className="label pt-0">
                  <span className="label-text font-semibold text-gray-700">Nama Brand / Alias</span>
                </label>
                <input
                  type="text"
                  className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                  value={companyInfo.brandName}
                  onChange={(e) => setCompanyInfo({ ...companyInfo, brandName: e.target.value })}
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold text-gray-700">Sektor / Bidang Industri</span>
                </label>
                <input
                  type="text"
                  className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                  value={companyInfo.industry}
                  onChange={(e) => setCompanyInfo({ ...companyInfo, industry: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold text-gray-700">Tanggal Berdiri</span>
                  </label>
                  <input
                    type="date"
                    className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                    value={companyInfo.foundedDate}
                    onChange={(e) => setCompanyInfo({ ...companyInfo, foundedDate: e.target.value })}
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold text-gray-700">Ukuran Perusahaan</span>
                  </label>
                  <select
                    className="select select-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                    value={companyInfo.employeeSize}
                    onChange={(e) => setCompanyInfo({ ...companyInfo, employeeSize: e.target.value })}
                  >
                    <option value="1-50 Karyawan">1-50 Karyawan</option>
                    <option value="50-150 Karyawan">50-150 Karyawan</option>
                    <option value="150-250 Karyawan">150-250 Karyawan</option>
                    <option value="250+ Karyawan">250+ Karyawan</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "contact" && (
          <div className="space-y-6">
            <div className="flex items-center gap-2 border-b border-gray-50 pb-3">
              <MapPin className="w-5 h-5 text-emerald-500" />
              <h2 className="text-base font-bold text-gray-900">Alamat & Informasi Kontak</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="form-control md:col-span-3">
                <label className="label pt-0">
                  <span className="label-text font-semibold text-gray-700">Alamat Kantor Pusat</span>
                </label>
                <input
                  type="text"
                  required
                  className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                  value={companyInfo.address}
                  onChange={(e) => setCompanyInfo({ ...companyInfo, address: e.target.value })}
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold text-gray-700">Kota / Kabupaten</span>
                </label>
                <input
                  type="text"
                  className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                  value={companyInfo.city}
                  onChange={(e) => setCompanyInfo({ ...companyInfo, city: e.target.value })}
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold text-gray-700">Provinsi</span>
                </label>
                <input
                  type="text"
                  className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                  value={companyInfo.province}
                  onChange={(e) => setCompanyInfo({ ...companyInfo, province: e.target.value })}
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold text-gray-700">Kode Pos</span>
                </label>
                <input
                  type="text"
                  className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                  value={companyInfo.postalCode}
                  onChange={(e) => setCompanyInfo({ ...companyInfo, postalCode: e.target.value })}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold text-gray-700 flex items-center gap-1.5">
                    <Phone className="w-4 h-4 text-gray-400" /> No. Telepon
                  </span>
                </label>
                <input
                  type="text"
                  className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                  value={companyInfo.phone}
                  onChange={(e) => setCompanyInfo({ ...companyInfo, phone: e.target.value })}
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold text-gray-700 flex items-center gap-1.5">
                    <Mail className="w-4 h-4 text-gray-400" /> Email Perusahaan
                  </span>
                </label>
                <input
                  type="email"
                  className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                  value={companyInfo.email}
                  onChange={(e) => setCompanyInfo({ ...companyInfo, email: e.target.value })}
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold text-gray-700 flex items-center gap-1.5">
                    <Globe className="w-4 h-4 text-gray-400" /> Website
                  </span>
                </label>
                <input
                  type="url"
                  className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                  value={companyInfo.website}
                  onChange={(e) => setCompanyInfo({ ...companyInfo, website: e.target.value })}
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === "legal" && (
          <div className="space-y-6">
            <div className="flex items-center gap-2 border-b border-gray-50 pb-3">
              <FileText className="w-5 h-5 text-emerald-500" />
              <h2 className="text-base font-bold text-gray-900">Legalitas & Informasi Perpajakan</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="form-control">
                <label className="label pt-0">
                  <span className="label-text font-semibold text-gray-700">NPWP Perusahaan (Nomor Pokok Wajib Pajak)</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: 01.234.567.8-012.000"
                  className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                  value={companyInfo.npwp}
                  onChange={(e) => setCompanyInfo({ ...companyInfo, npwp: e.target.value })}
                />
              </div>

              <div className="form-control">
                <label className="label pt-0">
                  <span className="label-text font-semibold text-gray-700">NIB (Nomor Induk Berusaha)</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="NIB 13 digit"
                  className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                  value={companyInfo.nib}
                  onChange={(e) => setCompanyInfo({ ...companyInfo, nib: e.target.value })}
                />
              </div>

              <div className="form-control md:col-span-2">
                <label className="label">
                  <span className="label-text font-semibold text-gray-700">Alamat Terdaftar Pajak (Faktur)</span>
                </label>
                <textarea
                  rows={2}
                  className="textarea textarea-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                  value={companyInfo.taxAddress}
                  onChange={(e) => setCompanyInfo({ ...companyInfo, taxAddress: e.target.value })}
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === "vision" && (
          <div className="space-y-6">
            <div className="flex items-center gap-2 border-b border-gray-50 pb-3">
              <Compass className="w-5 h-5 text-emerald-500" />
              <h2 className="text-base font-bold text-gray-900">Visi & Misi Perusahaan</h2>
            </div>

            <div className="space-y-4">
              <div className="form-control">
                <label className="label pt-0">
                  <span className="label-text font-semibold text-gray-700 flex items-center gap-1.5">
                    <Award className="w-4.5 h-4.5 text-amber-500" /> Visi Perusahaan
                  </span>
                </label>
                <textarea
                  rows={4}
                  className="textarea textarea-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500 text-sm leading-relaxed"
                  value={companyInfo.vision}
                  onChange={(e) => setCompanyInfo({ ...companyInfo, vision: e.target.value })}
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold text-gray-700 flex items-center gap-1.5">
                    <Compass className="w-4.5 h-4.5 text-blue-500" /> Misi Perusahaan
                  </span>
                </label>
                <textarea
                  rows={4}
                  className="textarea textarea-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500 text-sm leading-relaxed"
                  value={companyInfo.mission}
                  onChange={(e) => setCompanyInfo({ ...companyInfo, mission: e.target.value })}
                />
              </div>
            </div>
          </div>
        )}

        {/* Form Actions Footer */}
        <div className="flex justify-end border-t border-gray-50 pt-5 mt-5">
          <button
            type="submit"
            className="btn bg-emerald-500 hover:bg-emerald-600 border-none text-white gap-2 flex items-center px-6"
          >
            <Save className="w-4 h-4" />
            Simpan Perubahan
          </button>
        </div>
      </form>
    </div>
  );
}
