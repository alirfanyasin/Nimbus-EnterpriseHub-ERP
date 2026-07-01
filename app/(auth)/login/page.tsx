"use client";

import Link from "next/link";
import React, { useState } from "react";
import { Mail, Lock, LogIn } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = "/dashboard";
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div>
        <h3 className="text-2xl font-bold font-display text-gray-900">Sign In</h3>
        <p className="text-sm text-gray-500 mt-1.5">
          Masuk ke workspace Anda untuk mengelola seluruh modul ERP terpadu.
        </p>
      </div>

      {/* Login Form */}
      <form onSubmit={handleLoginSubmit} className="space-y-4">
        {/* Email input */}
        <div className="form-control">
          <label className="label pt-0">
            <span className="label-text font-semibold text-gray-600 text-xs uppercase tracking-wider">Email Address</span>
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

        {/* Password input */}
        <div className="form-control">
          <div className="flex justify-between items-center mb-1">
            <label className="label py-0">
              <span className="label-text font-semibold text-gray-600 text-xs uppercase tracking-wider">Password</span>
            </label>
            <Link
              href="/forgot-password"
              className="text-xs text-emerald-600 hover:text-emerald-700 font-semibold hover:underline"
            >
              Lupa Password?
            </Link>
          </div>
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

        {/* Remember Me */}
        <div className="flex items-center gap-2 py-1">
          <input
            type="checkbox"
            id="remember"
            name="remember"
            className="checkbox checkbox-xs border-gray-300 bg-white checked:bg-emerald-500 checked:border-emerald-500 rounded-xs"
          />
          <label htmlFor="remember" className="text-xs text-gray-500 font-medium cursor-pointer select-none">
            Ingat Sesi Masuk Saya
          </label>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="btn w-full bg-emerald-500 hover:bg-emerald-600 border-none text-white font-bold text-sm h-11 rounded-xl gap-2 flex items-center justify-center transition-all duration-300 shadow-sm mt-2"
        >
          Masuk ke Dashboard
          <LogIn className="w-4 h-4" />
        </button>
      </form>

      {/* Divider */}
      <div className="flex items-center gap-3 my-4">
        <hr className="border-gray-200 flex-1" />
        <span className="text-xs text-gray-400 font-bold uppercase tracking-widest">Atau masuk dengan</span>
        <hr className="border-gray-200 flex-1" />
      </div>

      {/* Google Login button */}
      <button
        onClick={() => {
          window.location.href = "/dashboard";
        }}
        className="btn w-full bg-white hover:bg-gray-50 border border-gray-200 text-gray-650 hover:text-gray-800 font-semibold text-sm h-11 rounded-xl gap-2.5 flex items-center justify-center transition-colors"
      >
        <svg className="w-4 h-4" viewBox="0 0 24 24">
          <path
            fill="currentColor"
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
          />
          <path
            fill="currentColor"
            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
          />
          <path
            fill="currentColor"
            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
          />
          <path
            fill="currentColor"
            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
          />
        </svg>
        Akun Google Kerja
      </button>

      {/* Footer link to Register */}
      <div className="text-center text-xs text-gray-500 pt-2">
        Belum memiliki akun perusahaan?{" "}
        <Link
          href="/register"
          className="text-emerald-600 hover:text-emerald-700 font-bold hover:underline"
        >
          Hubungi HRD / Daftar Baru
        </Link>
      </div>
    </div>
  );
}
