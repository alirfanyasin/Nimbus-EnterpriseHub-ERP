import React from "react";
import Image from "next/image";

interface AuthLayoutProps {
  children: React.ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 min-h-screen bg-white">
      {/* Left side banner */}
      <div className="relative col-span-2 hidden lg:block overflow-hidden">
        {/* Modern emerald gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-tr from-emerald-950/95 via-emerald-900/80 to-teal-800/40 z-10"></div>
        
        <Image
          src="/assets/image/bg-factory.jpg"
          alt="factory background"
          fill
          className="object-cover scale-105 filter blur-[1px] transition-transform duration-10000 ease-out"
          priority
        />
        
        {/* Content details */}
        <div className="absolute inset-0 z-20 flex flex-col justify-between p-12">
          {/* Logo brand */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-lg">
              <i className="fas fa-bolt text-emerald-600 text-lg"></i>
            </div>
            <div>
              <span className="font-display font-extrabold text-white text-xl tracking-tight block">
                Nimbus
              </span>
              <span className="text-[10px] text-emerald-300 font-bold tracking-wider uppercase">
                EnterpriseHub ERP
              </span>
            </div>
          </div>

          {/* Slogan */}
          <div className="max-w-xl space-y-4">
            <h2 className="text-white font-display font-extrabold text-4xl sm:text-5xl leading-tight">
              Sistem Operasional Bisnis Terpadu & Real-time.
            </h2>
            <p className="text-emerald-100 text-base leading-relaxed">
              Kelola seluruh administrasi HRM, pergerakan inventori pergudangan, pengadaan barang, hingga pembukuan kas penjualan dalam satu dasbor pintar.
            </p>
          </div>

          {/* Footer branding */}
          <div className="text-xs text-emerald-200/60">
            &copy; 2026 PT Sinergi Nusantara Raya. All rights reserved.
          </div>
        </div>
      </div>

      {/* Right side form - Card removed, only form remains */}
      <div className="flex justify-center items-center col-span-1 p-8 sm:p-12 bg-white">
        <div className="w-full max-w-md">
          {children}
        </div>
      </div>
    </div>
  );
}
