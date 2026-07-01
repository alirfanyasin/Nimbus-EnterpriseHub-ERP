"use client";

import React, { useState } from "react";
import { Plus, Search, Edit2, Trash2, X, FolderKanban, Scale } from "lucide-react";

interface Category {
  id: string;
  code: string;
  name: string;
  description: string;
}

interface Unit {
  id: string;
  code: string;
  name: string;
  shortName: string;
}

const initialCategories: Category[] = [
  { id: "1", code: "CAT-ELC", name: "Electronics", description: "Perangkat elektronik seperti laptop, handphone, aksesoris, dll." },
  { id: "2", code: "CAT-FUR", name: "Office Furniture", description: "Peralatan furnitur kantor seperti meja, kursi, lemari arsip." },
  { id: "3", code: "CAT-SUP", name: "Office Supplies", description: "Alat tulis kantor (ATK), kertas, tinta printer, dsb." },
  { id: "4", code: "CAT-RAW", name: "Raw Materials", description: "Bahan mentah pembentuk produk utama sebelum perakitan." },
];

const initialUnits: Unit[] = [
  { id: "1", code: "UN-PCS", name: "Pieces", shortName: "Pcs" },
  { id: "2", code: "UN-BOX", name: "Box", shortName: "Box" },
  { id: "3", code: "UN-SET", name: "Set", shortName: "Set" },
  { id: "4", code: "UN-KGS", name: "Kilograms", shortName: "Kg" },
];

export default function CategoriesAndUnitsPage() {
  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const [units, setUnits] = useState<Unit[]>(initialUnits);

  // Search states
  const [searchCategory, setSearchCategory] = useState("");
  const [searchUnit, setSearchUnit] = useState("");

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalTarget, setModalTarget] = useState<"category" | "unit">("category");
  const [modalAction, setModalAction] = useState<"add" | "edit" | "delete">("add");
  
  // Selected items for Edit/Delete
  const [selectedCat, setSelectedCat] = useState<Category | null>(null);
  const [selectedUnit, setSelectedUnit] = useState<Unit | null>(null);

  // Form states
  const [catForm, setCatForm] = useState({ code: "", name: "", description: "" });
  const [unitForm, setUnitForm] = useState({ code: "", name: "", shortName: "" });

  // Filtered lists
  const filteredCategories = categories.filter(
    (cat) =>
      cat.name.toLowerCase().includes(searchCategory.toLowerCase()) ||
      cat.code.toLowerCase().includes(searchCategory.toLowerCase())
  );

  const filteredUnits = units.filter(
    (u) =>
      u.name.toLowerCase().includes(searchUnit.toLowerCase()) ||
      u.code.toLowerCase().includes(searchUnit.toLowerCase()) ||
      u.shortName.toLowerCase().includes(searchUnit.toLowerCase())
  );

  // Modal openers
  const openCatModal = (action: "add" | "edit" | "delete", cat?: Category) => {
    setModalTarget("category");
    setModalAction(action);
    if (cat) {
      setSelectedCat(cat);
      setCatForm({ code: cat.code, name: cat.name, description: cat.description });
    } else {
      setCatForm({ code: `CAT-${new Date().getTime().toString().substring(10)}`, name: "", description: "" });
    }
    setIsModalOpen(true);
  };

  const openUnitModal = (action: "add" | "edit" | "delete", u?: Unit) => {
    setModalTarget("unit");
    setModalAction(action);
    if (u) {
      setSelectedUnit(u);
      setUnitForm({ code: u.code, name: u.name, shortName: u.shortName });
    } else {
      setUnitForm({ code: `UN-${new Date().getTime().toString().substring(10)}`, name: "", shortName: "" });
    }
    setIsModalOpen(true);
  };

  // Form handlers
  const handleCatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (modalAction === "add") {
      const newCat: Category = { id: Date.now().toString(), ...catForm };
      setCategories([newCat, ...categories]);
    } else if (modalAction === "edit" && selectedCat) {
      setCategories(categories.map((c) => (c.id === selectedCat.id ? { ...c, ...catForm } : c)));
    }
    setIsModalOpen(false);
  };

  const handleUnitSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (modalAction === "add") {
      const newUnit: Unit = { id: Date.now().toString(), ...unitForm };
      setUnits([newUnit, ...units]);
    } else if (modalAction === "edit" && selectedUnit) {
      setUnits(units.map((u) => (u.id === selectedUnit.id ? { ...u, ...unitForm } : u)));
    }
    setIsModalOpen(false);
  };

  const handleDelete = () => {
    if (modalTarget === "category" && selectedCat) {
      setCategories(categories.filter((c) => c.id !== selectedCat.id));
    } else if (modalTarget === "unit" && selectedUnit) {
      setUnits(units.filter((u) => u.id !== selectedUnit.id));
    }
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold font-display text-gray-900">Categories & Units (Kategori & Satuan)</h1>
        <p className="text-sm text-gray-500 mt-1">
          Kelola kategori pengelompokan produk dan satuan unit ukur yang digunakan untuk transaksi inventori Anda.
        </p>
      </div>

      {/* Two Column Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        
        {/* CATEGORY COLUMN */}
        <div className="bg-white border border-gray-100 rounded-2xl shadow-xs overflow-hidden flex flex-col h-full">
          <div className="p-5 border-b border-gray-100 flex items-center justify-between gap-4 bg-gray-50/30">
            <div className="flex items-center gap-2">
              <FolderKanban className="w-5 h-5 text-emerald-500" />
              <h2 className="font-bold text-gray-900 text-base">Kategori Produk</h2>
            </div>
            <button
              onClick={() => openCatModal("add")}
              className="btn btn-xs btn-emerald bg-emerald-500 hover:bg-emerald-600 border-none text-white gap-1 py-1 px-2.5 h-8 text-[11px]"
            >
              <Plus className="w-3.5 h-3.5" /> Tambah Kategori
            </button>
          </div>

          {/* Search bar */}
          <div className="p-4 border-b border-gray-100 bg-gray-50/10">
            <div className="relative w-full">
              <span className="absolute inset-y-0 left-3 flex items-center text-gray-400">
                <Search className="w-3.5 h-3.5" />
              </span>
              <input
                type="text"
                placeholder="Cari kode atau nama kategori..."
                className="input input-sm input-bordered w-full pl-9 h-9 bg-white border-gray-200 text-gray-800 text-xs focus:outline-none focus:border-emerald-500"
                value={searchCategory}
                onChange={(e) => setSearchCategory(e.target.value)}
              />
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto flex-1">
            <table className="table table-md w-full whitespace-nowrap">
              <thead>
                <tr className="border-b border-gray-100 text-gray-500 bg-gray-50/40 text-xs">
                  <th className="font-semibold py-3 pl-6">KODE</th>
                  <th className="font-semibold py-3">NAMA KATEGORI</th>
                  <th className="font-semibold py-3">DESKRIPSI</th>
                  <th className="font-semibold py-3 pr-6 text-right">AKSI</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredCategories.length > 0 ? (
                  filteredCategories.map((cat) => (
                    <tr key={cat.id} className="hover:bg-gray-50/70 transition-colors text-sm">
                      <td className="py-3 pl-6">
                        <span className="font-mono text-xs font-semibold text-gray-600 bg-gray-100 px-2 py-0.5 rounded">
                          {cat.code}
                        </span>
                      </td>
                      <td className="py-3 font-semibold text-gray-800">{cat.name}</td>
                      <td className="py-3">
                        <span className="text-xs text-gray-400 block max-w-[200px] truncate" title={cat.description}>
                          {cat.description || "-"}
                        </span>
                      </td>
                      <td className="py-3 pr-6 text-right">
                        <div className="flex justify-end gap-0.5">
                          <button
                            onClick={() => openCatModal("edit", cat)}
                            className="btn btn-square btn-ghost btn-xs text-gray-500 hover:text-emerald-600 hover:bg-emerald-50"
                            title="Edit"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => openCatModal("delete", cat)}
                            className="btn btn-square btn-ghost btn-xs text-gray-500 hover:text-rose-600 hover:bg-rose-50"
                            title="Hapus"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="text-center py-8 text-gray-400 text-xs">
                      Tidak ada kategori ditemukan.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* UNIT COLUMN */}
        <div className="bg-white border border-gray-100 rounded-2xl shadow-xs overflow-hidden flex flex-col h-full">
          <div className="p-5 border-b border-gray-100 flex items-center justify-between gap-4 bg-gray-50/30">
            <div className="flex items-center gap-2">
              <Scale className="w-5 h-5 text-emerald-500" />
              <h2 className="font-bold text-gray-900 text-base">Satuan Ukur (Units)</h2>
            </div>
            <button
              onClick={() => openUnitModal("add")}
              className="btn btn-xs btn-emerald bg-emerald-500 hover:bg-emerald-600 border-none text-white gap-1 py-1 px-2.5 h-8 text-[11px]"
            >
              <Plus className="w-3.5 h-3.5" /> Tambah Satuan
            </button>
          </div>

          {/* Search bar */}
          <div className="p-4 border-b border-gray-100 bg-gray-50/10">
            <div className="relative w-full">
              <span className="absolute inset-y-0 left-3 flex items-center text-gray-400">
                <Search className="w-3.5 h-3.5" />
              </span>
              <input
                type="text"
                placeholder="Cari kode, nama, atau singkatan..."
                className="input input-sm input-bordered w-full pl-9 h-9 bg-white border-gray-200 text-gray-800 text-xs focus:outline-none focus:border-emerald-500"
                value={searchUnit}
                onChange={(e) => setSearchUnit(e.target.value)}
              />
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto flex-1">
            <table className="table table-md w-full whitespace-nowrap">
              <thead>
                <tr className="border-b border-gray-100 text-gray-500 bg-gray-50/40 text-xs">
                  <th className="font-semibold py-3 pl-6">KODE</th>
                  <th className="font-semibold py-3">NAMA SATUAN</th>
                  <th className="font-semibold py-3">SINGKATAN / SIMBOL</th>
                  <th className="font-semibold py-3 pr-6 text-right">AKSI</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredUnits.length > 0 ? (
                  filteredUnits.map((u) => (
                    <tr key={u.id} className="hover:bg-gray-50/70 transition-colors text-sm">
                      <td className="py-3 pl-6">
                        <span className="font-mono text-xs font-semibold text-gray-600 bg-gray-100 px-2 py-0.5 rounded">
                          {u.code}
                        </span>
                      </td>
                      <td className="py-3 font-semibold text-gray-800">{u.name}</td>
                      <td className="py-3">
                        <span className="badge badge-outline border-emerald-200 text-emerald-700 font-semibold px-2">
                          {u.shortName}
                        </span>
                      </td>
                      <td className="py-3 pr-6 text-right">
                        <div className="flex justify-end gap-0.5">
                          <button
                            onClick={() => openUnitModal("edit", u)}
                            className="btn btn-square btn-ghost btn-xs text-gray-500 hover:text-emerald-600 hover:bg-emerald-50"
                            title="Edit"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => openUnitModal("delete", u)}
                            className="btn btn-square btn-ghost btn-xs text-gray-500 hover:text-rose-600 hover:bg-rose-50"
                            title="Hapus"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="text-center py-8 text-gray-400 text-xs">
                      Tidak ada satuan ukur ditemukan.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>

      {/* Dynamic Modal Dialog */}
      {isModalOpen && (
        <div className="modal modal-open bg-black/40 backdrop-blur-xs flex items-center justify-center z-50">
          <div className="modal-box max-w-md bg-white border border-gray-100 rounded-2xl shadow-xl p-6 relative">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute right-4 top-4 text-gray-400 hover:text-gray-600 p-1.5 hover:bg-gray-100 rounded-full transition"
            >
              <X className="w-5 h-5" />
            </button>

            {modalAction === "delete" ? (
              // DELETE CONFIRMATION MODAL
              <div className="space-y-4">
                <h3 className="text-lg font-bold font-display text-gray-900">Konfirmasi Hapus</h3>
                <p className="text-sm text-gray-500">
                  Apakah Anda yakin ingin menghapus {modalTarget === "category" ? "kategori" : "satuan"}{" "}
                  <span className="font-semibold text-gray-800">
                    {modalTarget === "category" ? selectedCat?.name : selectedUnit?.name}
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
                    Hapus
                  </button>
                </div>
              </div>
            ) : modalTarget === "category" ? (
              // CATEGORY FORM MODAL
              <form onSubmit={handleCatSubmit} className="space-y-4">
                <h3 className="text-lg font-bold font-display text-gray-900">
                  {modalAction === "add" ? "Tambah Kategori Baru" : "Edit Kategori"}
                </h3>
                
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold text-gray-700">Kode Kategori</span>
                  </label>
                  <input
                    type="text"
                    required
                    className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                    value={catForm.code}
                    onChange={(e) => setCatForm({ ...catForm, code: e.target.value.toUpperCase() })}
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold text-gray-700">Nama Kategori</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Electronics, Raw Materials"
                    className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                    value={catForm.name}
                    onChange={(e) => setCatForm({ ...catForm, name: e.target.value })}
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold text-gray-700">Deskripsi</span>
                  </label>
                  <textarea
                    placeholder="Deskripsi singkat fungsi kategori..."
                    rows={3}
                    className="textarea textarea-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500 text-sm"
                    value={catForm.description}
                    onChange={(e) => setCatForm({ ...catForm, description: e.target.value })}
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
                    {modalAction === "add" ? "Simpan" : "Simpan Perubahan"}
                  </button>
                </div>
              </form>
            ) : (
              // UNIT FORM MODAL
              <form onSubmit={handleUnitSubmit} className="space-y-4">
                <h3 className="text-lg font-bold font-display text-gray-900">
                  {modalAction === "add" ? "Tambah Satuan Baru" : "Edit Satuan"}
                </h3>
                
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold text-gray-700">Kode Satuan</span>
                  </label>
                  <input
                    type="text"
                    required
                    className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                    value={unitForm.code}
                    onChange={(e) => setUnitForm({ ...unitForm, code: e.target.value.toUpperCase() })}
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold text-gray-700">Nama Satuan</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Pieces, Kilograms"
                    className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                    value={unitForm.name}
                    onChange={(e) => setUnitForm({ ...unitForm, name: e.target.value })}
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold text-gray-700">Singkatan / Simbol Satuan</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Pcs, Box, Kg"
                    className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                    value={unitForm.shortName}
                    onChange={(e) => setUnitForm({ ...unitForm, shortName: e.target.value })}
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
                    {modalAction === "add" ? "Simpan" : "Simpan Perubahan"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
