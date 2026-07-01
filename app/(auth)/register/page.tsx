"use client";

import Link from "next/link";
import React, { useState } from "react";
import { User, Mail, Phone, Lock, UserPlus } from "lucide-react";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = "/login";
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div>
        <h3 className="text-2xl font-bold font-display text-gray-900">Sign Up</h3>
        <p className="text-sm text-gray-500 mt-1.5">
          Buat akun karyawan baru di portal administrasi Nimbus ERP.
        </p>
      </div>

      {/* Register Form */}
      <form onSubmit={handleRegisterSubmit} className="space-y-4">
        {/* Full Name input */}
        <div className="form-control">
          <label className="label pt-0">
            <span className="label-text font-semibold text-gray-600 text-xs uppercase tracking-wider">Nama Lengkap</span>
          </label>
          <div className="relative">
            <span className="absolute inset-y-0 left-3 flex items-center text-gray-400">
              <User className="w-4 h-4" />
            </span>
            <input
              type="text"
              required
              placeholder="John Doe"
              className="input input-bordered w-full pl-10 bg-white border-gray-200 text-gray-900 focus:outline-none focus:border-emerald-500 placeholder-gray-400 h-11 text-sm rounded-xl focus:ring-1 focus:ring-emerald-500"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
        </div>

        {/* Email input */}
        <div className="form-control">
          <label className="label pt-0">
            <span className="label-text font-semibold text-gray-600 text-xs uppercase tracking-wider">Alamat Email</span>
          </label>
          <div className="relative">
            <span className="absolute inset-y-0 left-3 flex items-center text-gray-400">
              <Mail className="w-4 h-4" />
            </span>
            <input
              type="email"
              required
              placeholder="name@company.com"
              className="input input-bordered w-full pl-10 bg-white border-gray-200 text-gray-900 focus:outline-none focus:border-emerald-500 placeholder-gray-400 h-11 text-sm rounded-xl focus:ring-1 focus:ring-emerald-500"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        </div>

        {/* Phone input */}
        <div className="form-control">
          <label className="label pt-0">
            <span className="label-text font-semibold text-gray-600 text-xs uppercase tracking-wider">Nomor Telepon (WA)</span>
          </label>
          <div className="relative">
            <span className="absolute inset-y-0 left-3 flex items-center text-gray-400">
              <Phone className="w-4 h-4" />
            </span>
            <input
              type="tel"
              required
              placeholder="08xxxxxxxxxx"
              className="input input-bordered w-full pl-10 bg-white border-gray-200 text-gray-900 focus:outline-none focus:border-emerald-500 placeholder-gray-400 h-11 text-sm rounded-xl focus:ring-1 focus:ring-emerald-500"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>
        </div>

        {/* Password input */}
        <div className="form-control">
          <label className="label pt-0">
            <span className="label-text font-semibold text-gray-600 text-xs uppercase tracking-wider">Kata Sandi Baru</span>
          </label>
          <div className="relative">
            <span className="absolute inset-y-0 left-3 flex items-center text-gray-400">
              <Lock className="w-4 h-4" />
            </span>
            <input
              type="password"
              required
              placeholder="••••••••"
              className="input input-bordered w-full pl-10 bg-white border-gray-200 text-gray-900 focus:outline-none focus:border-emerald-500 placeholder-gray-400 h-11 text-sm rounded-xl focus:ring-1 focus:ring-emerald-500"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
        </div>

        {/* Terms Agree checkbox */}
        <div className="flex items-center gap-2 py-1">
          <input
            type="checkbox"
            required
            id="terms"
            name="terms"
            className="checkbox checkbox-xs border-gray-300 bg-white checked:bg-emerald-500 checked:border-emerald-500 rounded-xs"
          />
          <label htmlFor="terms" className="text-xs text-gray-500 font-medium cursor-pointer select-none">
            Saya menyetujui syarat & ketentuan lisensi internal.
          </label>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="btn w-full bg-emerald-500 hover:bg-emerald-600 border-none text-white font-bold text-sm h-11 rounded-xl gap-2 flex items-center justify-center transition-all duration-300 shadow-sm mt-2"
        >
          Daftar Akun Baru
          <UserPlus className="w-4 h-4" />
        </button>
      </form>

      {/* Footer link to Login */}
      <div className="text-center text-xs text-gray-500 pt-2 border-t border-gray-100">
        Sudah terdaftar sebagai karyawan?{" "}
        <Link
          href="/login"
          className="text-emerald-600 hover:text-emerald-700 font-bold hover:underline"
        >
          Masuk Sekarang
        </Link>
      </div>
    </div>
  );
}
