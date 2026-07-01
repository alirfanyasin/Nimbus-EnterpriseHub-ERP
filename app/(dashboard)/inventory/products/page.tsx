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
  Package,
  Layers,
  DollarSign,
  AlertTriangle,
  Camera,
  Tags,
} from "lucide-react";

interface Product {
  id: string;
  sku: string;
  name: string;
  category: string;
  unit: string;
  costPrice: number;
  sellingPrice: number;
  stock: number;
  minStock: number;
  description: string;
  imageUrl?: string;
  imageSeed?: string;
}

const initialProducts: Product[] = [
  {
    id: "1",
    sku: "SKU-ELC-001",
    name: "MacBook Pro M3 Max 16-inch",
    category: "Electronics",
    unit: "Unit",
    costPrice: 48000000,
    sellingPrice: 54999000,
    stock: 15,
    minStock: 5,
    description: "Laptop professional Apple dengan chip M3 Max, RAM 36GB, SSD 1TB.",
    imageSeed: "macbook",
  },
  {
    id: "2",
    sku: "SKU-ELC-002",
    name: "iPhone 15 Pro Max 256GB Black Titanium",
    category: "Electronics",
    unit: "Unit",
    costPrice: 20500000,
    sellingPrice: 23999000,
    stock: 35,
    minStock: 10,
    description: "Smartphone flagship Apple dengan bodi titanium, chip A17 Pro, kamera zoom 5x.",
    imageSeed: "iphone",
  },
  {
    id: "3",
    sku: "SKU-OFC-051",
    name: "Kursi Kerja Ergonomis Jaring",
    category: "Office Furniture",
    unit: "Pcs",
    costPrice: 1200000,
    sellingPrice: 1650000,
    stock: 4,
    minStock: 5,
    description: "Kursi kantor dengan penyangga pinggang ergonomis, sandaran tangan 3D, bahan mesh breathable.",
    imageSeed: "chair",
  },
  {
    id: "4",
    sku: "SKU-OFC-082",
    name: "Meja Kerja Minimalis Kayu Jati",
    category: "Office Furniture",
    unit: "Pcs",
    costPrice: 2100000,
    sellingPrice: 2890000,
    stock: 12,
    minStock: 3,
    description: "Meja kantor berbahan kayu jati solid berkualitas tinggi dengan laci penyimpanan terintegrasi.",
    imageSeed: "desk",
  },
  {
    id: "5",
    sku: "SKU-OFC-105",
    name: "Kertas HVS A4 80gsm Sinar Dunia",
    category: "Office Supplies",
    unit: "Box",
    costPrice: 210000,
    sellingPrice: 265000,
    stock: 0,
    minStock: 10,
    description: "Kertas cetak serbaguna HVS A4 ketebalan 80gsm, isi 5 rim per box.",
    imageSeed: "paper",
  },
];

const availableCategories = [
  "Electronics",
  "Office Furniture",
  "Office Supplies",
  "Raw Materials",
  "Packaging",
];

const availableUnits = ["Unit", "Pcs", "Box", "Set", "Kg", "Liters"];

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<"add" | "edit" | "delete" | "view">("add");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Form states
  const [formData, setFormData] = useState({
    sku: "",
    name: "",
    category: availableCategories[0],
    unit: availableUnits[0],
    costPrice: 0,
    sellingPrice: 0,
    stock: 0,
    minStock: 0,
    description: "",
    imageUrl: "",
  });

  // Calculate statistics
  const totalProducts = products.length;
  
  const totalStockValue = products.reduce(
    (acc, curr) => acc + (curr.stock * curr.costPrice),
    0
  );

  const lowStockCount = products.filter(
    (p) => p.stock > 0 && p.stock <= p.minStock
  ).length;

  const outOfStockCount = products.filter((p) => p.stock === 0).length;

  // Filtered list
  const filteredProducts = products.filter((prod) => {
    const matchesSearch =
      prod.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = filterCategory === "All" || prod.category === filterCategory;
    return matchesSearch && matchesCategory;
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
      sku: `SKU-${new Date().getTime().toString().substring(7)}`,
      name: "",
      category: availableCategories[0],
      unit: availableUnits[0],
      costPrice: 0,
      sellingPrice: 0,
      stock: 0,
      minStock: 5,
      description: "",
      imageUrl: "",
    });
    setModalType("add");
    setIsModalOpen(true);
  };

  const openEditModal = (prod: Product) => {
    setSelectedProduct(prod);
    setFormData({
      sku: prod.sku,
      name: prod.name,
      category: prod.category,
      unit: prod.unit,
      costPrice: prod.costPrice,
      sellingPrice: prod.sellingPrice,
      stock: prod.stock,
      minStock: prod.minStock,
      description: prod.description,
      imageUrl: prod.imageUrl || "",
    });
    setModalType("edit");
    setIsModalOpen(true);
  };

  const openDeleteModal = (prod: Product) => {
    setSelectedProduct(prod);
    setModalType("delete");
    setIsModalOpen(true);
  };

  const openViewModal = (prod: Product) => {
    setSelectedProduct(prod);
    setModalType("view");
    setIsModalOpen(true);
  };

  // Submit handlers
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formattedProduct: Product = {
      id: modalType === "add" ? Date.now().toString() : selectedProduct?.id || "",
      sku: formData.sku,
      name: formData.name,
      category: formData.category,
      unit: formData.unit,
      costPrice: Number(formData.costPrice) || 0,
      sellingPrice: Number(formData.sellingPrice) || 0,
      stock: Number(formData.stock) || 0,
      minStock: Number(formData.minStock) || 0,
      description: formData.description,
      imageUrl: formData.imageUrl,
      imageSeed: modalType === "add" ? "product" : selectedProduct?.imageSeed,
    };

    if (modalType === "add") {
      setProducts([formattedProduct, ...products]);
    } else if (modalType === "edit" && selectedProduct) {
      setProducts(
        products.map((p) => (p.id === selectedProduct.id ? formattedProduct : p))
      );
    }
    setIsModalOpen(false);
  };

  const handleDelete = () => {
    if (selectedProduct) {
      setProducts(products.filter((p) => p.id !== selectedProduct.id));
      setIsModalOpen(false);
      setSelectedProduct(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold font-display text-gray-900">Products (Produk)</h1>
          <p className="text-sm text-gray-500 mt-1">
            Kelola master data produk inventori, kategori, satuan unit, harga beli, harga jual, dan kontrol minimal stok.
          </p>
        </div>
        <button
          onClick={openAddModal}
          className="btn btn-emerald bg-emerald-500 hover:bg-emerald-600 border-none text-white gap-2 flex items-center justify-center self-start sm:self-auto"
        >
          <Plus className="w-5 h-5" />
          Tambah Produk Baru
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Products Card */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center shrink-0">
            <Package className="w-6 h-6 text-gray-500" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-semibold block uppercase">Total Produk</span>
            <span className="text-2xl font-bold text-gray-900">{totalProducts} Item</span>
          </div>
        </div>

        {/* Total Stock Value Card */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
            <DollarSign className="w-6 h-6 text-emerald-500" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-semibold block uppercase">Nilai Aset Stok</span>
            <span className="text-lg sm:text-xl font-bold text-gray-900">{formatRupiah(totalStockValue)}</span>
          </div>
        </div>

        {/* Low Stock Alert Card */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-6 h-6 text-amber-500" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-semibold block uppercase">Stok Tipis (Low)</span>
            <span className="text-2xl font-bold text-gray-900">{lowStockCount} Item</span>
          </div>
        </div>

        {/* Out of Stock Card */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-2xs">
          <div className="w-12 h-12 rounded-xl bg-rose-50 flex items-center justify-center shrink-0">
            <XCircle className="w-6 h-6 text-rose-500" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-semibold block uppercase">Stok Habis (Out)</span>
            <span className="text-2xl font-bold text-gray-900">{outOfStockCount} Item</span>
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
                placeholder="Cari SKU, nama produk, kategori..."
                className="input input-sm input-bordered w-full pl-9 h-10 bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Category Filter Dropdown */}
            <div className="relative w-full sm:w-48">
              <select
                className="select select-bordered select-sm w-full h-10 bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500 font-medium"
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
              >
                <option value="All">Semua Kategori</option>
                {availableCategories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="text-xs text-gray-500 font-medium self-end md:self-auto">
            Menampilkan <span className="text-gray-900 font-semibold">{filteredProducts.length}</span> Produk
          </div>
        </div>

        {/* Table list */}
        <div className="overflow-x-auto">
          <table className="table table-md w-full min-w-[950px] whitespace-nowrap">
            <thead>
              <tr className="border-b border-gray-100 text-gray-500 bg-gray-50/40">
                <th className="font-semibold text-xs py-4 pl-6">FOTO</th>
                <th className="font-semibold text-xs py-4">SKU / KODE</th>
                <th className="font-semibold text-xs py-4">NAMA PRODUK</th>
                <th className="font-semibold text-xs py-4">KATEGORI</th>
                <th className="font-semibold text-xs py-4">HARGA BELI</th>
                <th className="font-semibold text-xs py-4">HARGA JUAL</th>
                <th className="font-semibold text-xs py-4">STOK / SATUAN</th>
                <th className="font-semibold text-xs py-4">STATUS STOK</th>
                <th className="font-semibold text-xs py-4 pr-6 text-right">AKSI</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((prod) => (
                  <tr key={prod.id} className="hover:bg-gray-50/70 transition-colors">
                    <td className="py-4 pl-6">
                      <div className="w-12 h-12 rounded-xl overflow-hidden bg-gray-100 border border-gray-100 flex items-center justify-center shrink-0">
                        <img
                          src={prod.imageUrl || `https://picsum.photos/seed/${prod.imageSeed || prod.id}/80/80.jpg`}
                          alt={prod.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </td>
                    <td className="py-4">
                      <span className="font-mono text-xs font-semibold text-gray-600 bg-gray-100 px-2.5 py-1 rounded">
                        {prod.sku}
                      </span>
                    </td>
                    <td className="py-4">
                      <div>
                        <span className="font-semibold text-gray-900 block text-sm">{prod.name}</span>
                        <span className="text-xs text-gray-400 block mt-0.5 max-w-xs truncate">{prod.description}</span>
                      </div>
                    </td>
                    <td className="py-4 text-gray-700 text-sm font-medium">
                      {prod.category}
                    </td>
                    <td className="py-4 text-gray-600 text-sm font-medium">
                      {formatRupiah(prod.costPrice)}
                    </td>
                    <td className="py-4 text-gray-900 text-sm font-semibold">
                      {formatRupiah(prod.sellingPrice)}
                    </td>
                    <td className="py-4 font-semibold text-gray-800 text-sm">
                      {prod.stock} {prod.unit}
                    </td>
                    <td className="py-4">
                      {prod.stock === 0 ? (
                        <span className="inline-flex text-nowrap items-center gap-1 text-xs font-semibold text-rose-700 bg-rose-50 px-2.5 py-1 rounded-full">
                          <XCircle className="w-3.5 h-3.5" />
                          Habis
                        </span>
                      ) : prod.stock <= prod.minStock ? (
                        <span className="inline-flex text-nowrap items-center gap-1 text-xs font-semibold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full">
                          <AlertTriangle className="w-3.5 h-3.5" />
                          Tipis (Low)
                        </span>
                      ) : (
                        <span className="inline-flex text-nowrap items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Tersedia
                        </span>
                      )}
                    </td>
                    <td className="py-4 pr-6 text-right">
                      <div className="flex justify-end gap-1">
                        <button
                          onClick={() => openViewModal(prod)}
                          className="btn btn-square btn-ghost btn-sm text-gray-500 hover:text-blue-600 hover:bg-blue-50"
                          title="Detail"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => openEditModal(prod)}
                          className="btn btn-square btn-ghost btn-sm text-gray-500 hover:text-emerald-600 hover:bg-emerald-50"
                          title="Edit"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => openDeleteModal(prod)}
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
                  <td colSpan={9} className="text-center py-12 text-gray-400 text-sm">
                    Tidak ada data produk yang cocok dengan pencarian Anda.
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

            {modalType === "view" && selectedProduct ? (
              // DETAIL VIEW MODAL
              <div className="space-y-5">
                <div className="flex items-center gap-4 border-b border-gray-100 pb-4">
                  <div className="w-16 h-16 rounded-xl overflow-hidden bg-gray-100 border border-gray-200 flex items-center justify-center shrink-0">
                    <img
                      src={selectedProduct.imageUrl || `https://picsum.photos/seed/${selectedProduct.imageSeed || selectedProduct.id}/120/120.jpg`}
                      alt={selectedProduct.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 leading-snug">{selectedProduct.name}</h3>
                    <span className="font-mono text-xs font-semibold text-gray-500 bg-gray-100 px-2.5 py-0.5 rounded mt-1.5 inline-block">
                      SKU: {selectedProduct.sku}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div className="space-y-1">
                    <span className="text-xs text-gray-400 block uppercase font-semibold">Kategori</span>
                    <span className="text-gray-800 font-semibold">{selectedProduct.category}</span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs text-gray-400 block uppercase font-semibold">Satuan Unit</span>
                    <span className="text-gray-800 font-semibold">{selectedProduct.unit}</span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs text-gray-400 block uppercase font-semibold">Harga Beli</span>
                    <span className="text-gray-800 font-semibold">{formatRupiah(selectedProduct.costPrice)}</span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs text-gray-400 block uppercase font-semibold">Harga Jual</span>
                    <span className="text-gray-800 font-semibold text-emerald-600">{formatRupiah(selectedProduct.sellingPrice)}</span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs text-gray-400 block uppercase font-semibold">Stok Saat Ini</span>
                    <span className="text-gray-800 font-semibold">{selectedProduct.stock} {selectedProduct.unit}</span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs text-gray-400 block uppercase font-semibold">Batas Minimum Stok</span>
                    <span className="text-gray-800 font-semibold">{selectedProduct.minStock} {selectedProduct.unit}</span>
                  </div>
                  <div className="space-y-1 sm:col-span-2">
                    <span className="text-xs text-gray-400 block uppercase font-semibold">Status Stok</span>
                    <div>
                      {selectedProduct.stock === 0 ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-700 bg-rose-50 px-2.5 py-1 rounded-full">
                          <XCircle className="w-3.5 h-3.5" /> Habis
                        </span>
                      ) : selectedProduct.stock <= selectedProduct.minStock ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full">
                          <AlertTriangle className="w-3.5 h-3.5" /> Tipis (Low)
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Tersedia
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="space-y-1 sm:col-span-2">
                    <span className="text-xs text-gray-400 block uppercase font-semibold">Deskripsi</span>
                    <p className="text-gray-700 leading-relaxed text-xs">{selectedProduct.description || "-"}</p>
                  </div>
                </div>

                <div className="modal-action flex justify-end pt-3 border-t border-gray-100">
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
                  {modalType === "add" ? "Tambah Produk Baru" : "Edit Produk"}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700">SKU / Kode Produk</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: SKU-ELC-001"
                      className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.sku}
                      onChange={(e) => setFormData({ ...formData, sku: e.target.value.toUpperCase() })}
                    />
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700">Nama Produk</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Nama lengkap produk"
                      className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700">Kategori</span>
                    </label>
                    <select
                      className="select select-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    >
                      {availableCategories.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700">Satuan Unit</span>
                    </label>
                    <select
                      className="select select-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.unit}
                      onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                    >
                      {availableUnits.map((u) => (
                        <option key={u} value={u}>
                          {u}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700">Harga Beli (Cost)</span>
                    </label>
                    <input
                      type="number"
                      required
                      placeholder="Harga modal beli"
                      className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.costPrice || ""}
                      onChange={(e) => setFormData({ ...formData, costPrice: Number(e.target.value) || 0 })}
                    />
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700">Harga Jual (Retail)</span>
                    </label>
                    <input
                      type="number"
                      required
                      placeholder="Harga jual ritel"
                      className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.sellingPrice || ""}
                      onChange={(e) => setFormData({ ...formData, sellingPrice: Number(e.target.value) || 0 })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700">Jumlah Stok</span>
                    </label>
                    <input
                      type="number"
                      required
                      min="0"
                      className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.stock}
                      onChange={(e) => setFormData({ ...formData, stock: Number(e.target.value) || 0 })}
                    />
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-gray-700">Batas Min. Stok (Alert)</span>
                    </label>
                    <input
                      type="number"
                      required
                      min="0"
                      className="input input-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500"
                      value={formData.minStock}
                      onChange={(e) => setFormData({ ...formData, minStock: Number(e.target.value) || 0 })}
                    />
                  </div>
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold text-gray-700">Gambar Produk</span>
                  </label>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl overflow-hidden bg-gray-100 border border-gray-200 flex items-center justify-center shrink-0">
                      {formData.imageUrl ? (
                        <img
                          src={formData.imageUrl}
                          alt="Preview"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <Package className="w-6 h-6 text-gray-400" />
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
                              imageUrl: reader.result as string,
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
                    <span className="label-text font-semibold text-gray-700">Deskripsi / Spesifikasi</span>
                  </label>
                  <textarea
                    placeholder="Tulis spesifikasi singkat atau penjelasan produk..."
                    rows={2}
                    className="textarea textarea-bordered w-full bg-white border-gray-200 text-gray-800 focus:outline-none focus:border-emerald-500 text-xs"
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
              // DELETE CONFIRMATION MODAL
              <div className="space-y-4">
                <h3 className="text-lg font-bold font-display text-gray-900">Konfirmasi Hapus</h3>
                <p className="text-sm text-gray-500">
                  Apakah Anda yakin ingin menghapus produk{" "}
                  <span className="font-semibold text-gray-800">{selectedProduct?.name} ({selectedProduct?.sku})</span>?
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
                    Hapus Produk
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
