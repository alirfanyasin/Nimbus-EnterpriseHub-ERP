"use client";

import Link from "next/link";
import React, { useState } from "react";
import { Mail, KeyRound, ArrowLeft } from "lucide-react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleResetSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div>
        <h3 className="text-2xl font-bold font-display text-gray-900">Reset Password</h3>
        <p className="text-sm text-gray-500 mt-1.5">
          Masukkan alamat email resmi Anda untuk menerima instruksi pemulihan kata sandi.
        </p>
      </div>

      {!submitted ? (
        <form onSubmit={handleResetSubmit} className="space-y-4">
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

          {/* Submit Button */}
          <button
            type="submit"
            className="btn w-full bg-emerald-500 hover:bg-emerald-600 border-none text-white font-bold text-sm h-11 rounded-xl gap-2 flex items-center justify-center transition-all duration-300 shadow-sm mt-2"
          >
            Kirim Link Pemulihan
            <KeyRound className="w-4 h-4" />
          </button>
        </form>
      ) : (
        <div className="space-y-4 bg-emerald-50 border border-emerald-100 rounded-2xl p-4 text-emerald-800 text-xs leading-relaxed">
          <p className="font-semibold text-sm mb-1">Email Pemulihan Terkirim!</p>
          Kami telah mengirimkan tautan pengaturan ulang sandi baru ke <span className="font-bold">{email}</span>. Silakan periksa kotak masuk atau folder spam email Anda.
        </div>
      )}

      {/* Footer link to Login */}
      <div className="text-center text-xs text-gray-500 pt-2 border-t border-gray-100">
        <Link
          href="/login"
          className="text-gray-500 hover:text-gray-700 font-bold hover:underline inline-flex items-center gap-1.5"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Kembali ke Halaman Login
        </Link>
      </div>
    </div>
  );
}
