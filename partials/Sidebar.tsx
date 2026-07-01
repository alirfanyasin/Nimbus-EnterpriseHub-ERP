"use client";

import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();
  const [openSubmenus, setOpenSubmenus] = useState<Record<string, boolean>>({});

  // Close sidebar on resize to desktop size
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        onClose();
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [onClose]);

  // Automatically open parent submenu based on current pathname
  useEffect(() => {
    if (pathname) {
      const segments = pathname.split("/");
      if (segments.length > 1 && segments[1]) {
        const activeSub = segments[1];
        setOpenSubmenus((prev) => ({
          ...prev,
          [activeSub]: true,
        }));
      }
    }
  }, [pathname]);

  const toggleSubmenu = (menuKey: string) => {
    setOpenSubmenus((prev) => ({
      ...prev,
      [menuKey]: !prev[menuKey],
    }));
  };

  const handleNavigation = () => {
    if (window.innerWidth < 1024) {
      onClose();
    }
  };

  // Helper to render active/inactive submenu links
  const renderSubmenuItem = (href: string, label: string) => {
    const isActive = pathname === href;
    return (
      <a
        href={href}
        onClick={handleNavigation}
        className={`flex items-center gap-2.5 pl-10 pr-3 py-2 text-sm transition-colors ${
          isActive ? "text-emerald-400 font-semibold" : "text-gray-500 hover:text-emerald-400"
        }`}
      >
        <span
          className={`w-1 h-1 rounded-full transition-colors ${
            isActive ? "bg-emerald-400 scale-125" : "bg-gray-600"
          }`}
        ></span>
        <span>{label}</span>
      </a>
    );
  };

  // Helper to render parent submenu button with active check
  const renderParentButton = (key: string, icon: string, label: string) => {
    const isSubActive = pathname.startsWith(`/${key}`);
    const isOpen = !!openSubmenus[key];
    return (
      <button
        onClick={() => toggleSubmenu(key)}
        className={`menu-item w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
          isSubActive ? "active text-emerald-400 bg-emerald-500/5" : "hover:text-emerald-400"
        }`}
      >
        <span className="flex items-center gap-3">
          <i className={`${icon} w-4 text-center text-sm`}></i>
          <span>{label}</span>
        </span>
        <i
          className={`fas fa-chevron-down text-[10px] submenu-icon transition-transform duration-200 ${
            isOpen ? "open rotate-180 text-emerald-400" : ""
          }`}
        ></i>
      </button>
    );
  };

  return (
    <div>
      <aside
        id="sidebar"
        className={`sidebar fixed top-0 left-0 z-50 h-screen w-[260px] bg-[#0E1117] text-gray-400 flex flex-col transition-transform duration-300 lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand */}
        <div className="flex items-center justify-between px-5 h-16 border-b border-white/5 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-400 flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <i className="fas fa-bolt text-[#0E1117] text-base"></i>
            </div>
            <div>
              <p className="font-display font-bold text-white text-base leading-none">
                Nimbus
              </p>
              <p className="text-[9px] text-emerald-400 font-semibold mt-1">EnterpriseHub ERP</p>
            </div>
          </div>
          <button
            id="closeSidebar"
            onClick={onClose}
            className="lg:hidden w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/5 text-gray-400"
          >
            <i className="fas fa-times text-sm"></i>
          </button>
        </div>

        {/* Menu */}
        <nav className="flex-1 overflow-y-auto sidebar-scroll py-4 px-4">
          <p className="px-2 mb-2 text-[10px] font-semibold text-gray-600 uppercase tracking-widest">
            Menu
          </p>

          <a
            href="/dashboard"
            onClick={handleNavigation}
            className={`menu-item flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium mb-1 ${
              pathname === "/dashboard" ? "active text-emerald-400" : ""
            }`}
          >
            <i className="fas fa-grip w-4 text-center text-sm"></i>
            <span>Dashboard</span>
          </a>

          {/* HRM Submenu */}
          <div className="mb-1">
            {renderParentButton("hrm", "fas fa-users-gear", "Human Resources")}
            <div className={`submenu ${openSubmenus["hrm"] ? "open" : ""}`}>
              {renderSubmenuItem("/hrm/company", "Company Profile")}
              {renderSubmenuItem("/hrm/branches", "Branches")}
              {renderSubmenuItem("/hrm/departments", "Departments")}
              {renderSubmenuItem("/hrm/positions", "Positions")}
              {renderSubmenuItem("/hrm/employees", "Employees")}
              {renderSubmenuItem("/hrm/attendance", "Attendance")}
              {renderSubmenuItem("/hrm/leaves", "Leave Management")}
              {renderSubmenuItem("/hrm/payroll", "Payroll")}
            </div>
          </div>

          {/* Inventory Submenu */}
          <div className="mb-1">
            {renderParentButton("inventory", "fas fa-boxes-stacked", "Inventory")}
            <div className={`submenu ${openSubmenus["inventory"] ? "open" : ""}`}>
              {renderSubmenuItem("/inventory/products", "Products")}
              {renderSubmenuItem("/inventory/categories", "Categories & Units")}
              {renderSubmenuItem("/inventory/warehouses", "Warehouses")}
              {renderSubmenuItem("/inventory/stock", "Stock Management")}
              {renderSubmenuItem("/inventory/adjustments", "Stock Adjustments")}
            </div>
          </div>

          {/* Purchasing Submenu */}
          <div className="mb-1">
            {renderParentButton("purchasing", "fas fa-cart-shopping", "Purchasing")}
            <div className={`submenu ${openSubmenus["purchasing"] ? "open" : ""}`}>
              {renderSubmenuItem("/purchasing/suppliers", "Suppliers")}
              {renderSubmenuItem("/purchasing/orders", "Purchase Orders")}
              {renderSubmenuItem("/purchasing/receipts", "Goods Receipts")}
              {renderSubmenuItem("/purchasing/invoices", "Purchase Invoices")}
            </div>
          </div>

          {/* Sales Submenu */}
          <div className="mb-1">
            {renderParentButton("sales", "fas fa-dollar-sign", "Sales")}
            <div className={`submenu ${openSubmenus["sales"] ? "open" : ""}`}>
              {renderSubmenuItem("/sales/customers", "Customers")}
              {renderSubmenuItem("/sales/quotations", "Quotations")}
              {renderSubmenuItem("/sales/orders", "Sales Orders")}
              {renderSubmenuItem("/sales/invoices", "Invoices")}
              {renderSubmenuItem("/sales/payments", "Payments")}
            </div>
          </div>

          {/* Finance Submenu */}
          <div className="mb-1">
            {renderParentButton("finance", "fas fa-file-invoice-dollar", "Finance")}
            <div className={`submenu ${openSubmenus["finance"] ? "open" : ""}`}>
              {renderSubmenuItem("/finance/journal", "Journal Entries")}
              {renderSubmenuItem("/finance/ledger", "General Ledger")}
              {renderSubmenuItem("/finance/cashflow", "Cash Flow")}
              {renderSubmenuItem("/finance/transactions", "Income & Expenses")}
            </div>
          </div>

          <p className="px-2 mt-5 mb-2 text-[10px] font-semibold text-gray-600 uppercase tracking-widest">
            System
          </p>

          {/* User & Access Management Submenu */}
          <div className="mb-1">
            {renderParentButton("system", "fas fa-sliders", "System Administration")}
            <div className={`submenu ${openSubmenus["system"] ? "open" : ""}`}>
              {renderSubmenuItem("/system/users", "Users Management")}
              {renderSubmenuItem("/system/roles", "Roles & Permissions")}
              {renderSubmenuItem("/system/audit-logs", "Audit Logs")}
            </div>
          </div>
          <a
            href="#"
            onClick={handleNavigation}
            className={`menu-item flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium mt-4 mb-1 ${
              pathname === "/help" ? "active text-emerald-400" : ""
            }`}
          >
            <i className="fas fa-circle-question w-4 text-center text-sm"></i>
            <span>Help Center</span>
          </a>
        </nav>

        {/* Storage card */}
        <div className="px-4 pb-3 shrink-0">
          <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-emerald-500/15 to-cyan-500/10 border border-emerald-500/20 p-4">
            <div className="absolute -right-4 -top-4 w-16 h-16 bg-emerald-400/20 rounded-full blur-xl"></div>
            <p className="text-xs text-gray-300 font-medium">Storage</p>
            <div className="mt-2 mb-1.5">
              <div className="flex justify-between text-[10px] text-gray-400 mb-1">
                <span>68.4 GB</span>
                <span>of 100 GB</span>
              </div>
              <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full w-[68%] bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full"></div>
              </div>
            </div>
            <button className="mt-3 w-full py-1.5 text-xs font-semibold text-[#0E1117] bg-emerald-400 hover:bg-emerald-300 rounded-lg transition-colors">
              Upgrade Plan
            </button>
          </div>
        </div>

        {/* User */}
        <div className="p-3 border-t border-white/5 shrink-0">
          <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 cursor-pointer">
            <div className="relative">
              <img
                src="https://picsum.photos/seed/aulia/80/80.jpg"
                className="w-9 h-9 rounded-full object-cover"
                alt="User profile"
              />
              <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-400 rounded-full ring-2 ring-[#0E1117]"></span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">
                Aulia Rahman
              </p>
              <p className="text-xs text-gray-500 truncate">admin@nimbus.io</p>
            </div>
            <i className="fas fa-ellipsis-vertical text-gray-500 text-sm"></i>
          </div>
        </div>
      </aside>

      {/* Backdrop */}
      <div
        id="backdrop"
        onClick={onClose}
        className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 lg:hidden ${
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      ></div>
    </div>
  );
}
