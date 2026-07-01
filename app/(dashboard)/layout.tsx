"use client";

import Footer from "@/partials/Footer";
import Navbar from "@/partials/Navbar";
import Sidebar from "@/partials/Sidebar";
import React, { useState } from "react";

interface typeDashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({
  children,
}: typeDashboardLayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div>
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      <div className="lg:pl-[260px] min-h-screen flex flex-col">
        <Navbar onOpenSidebar={() => setIsSidebarOpen(true)} />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 grid-bg">
          {children}
          <Footer />
        </main>
      </div>
    </div>
  );
}
