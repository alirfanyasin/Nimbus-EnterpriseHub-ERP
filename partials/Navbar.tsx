import React from "react";

interface NavbarProps {
  onOpenSidebar: () => void;
}

export default function Navbar({ onOpenSidebar }: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 bg-[#F5F6F2]/85 backdrop-blur-md border-b border-gray-200/80">
      <div className="flex items-center gap-3 px-4 sm:px-6 lg:px-8 h-16">
        <button
          id="openSidebar"
          onClick={onOpenSidebar}
          className="lg:hidden w-9 h-9 flex items-center justify-center rounded-lg hover:bg-gray-200/60 text-gray-700"
        >
          <i className="fas fa-bars"></i>
        </button>

        <div className="flex-1 max-w-md relative">
          <i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm"></i>
          <input
            type="text"
            placeholder="Search anything..."
            className="w-full pl-9 pr-12 py-2 text-sm bg-white border border-gray-200 rounded-lg focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20 transition"
          />
          <kbd className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-semibold text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded border border-gray-200 hidden sm:block">
            ⌘ + K
          </kbd>
        </div>

        <div className="flex items-center gap-1 ml-auto">
          <button
            className="relative w-9 h-9 flex items-center justify-center rounded-lg hover:bg-gray-200/60 text-gray-600"
            aria-label="Notifications"
          >
            <i className="fas fa-bell text-sm"></i>
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full ring-2 ring-[#F5F6F2]"></span>
          </button>
          <div className="w-px h-6 bg-gray-300 mx-1 hidden sm:block"></div>
          <button
            className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-gray-200/60 text-gray-600 hidden sm:flex"
            aria-label="Fullscreen"
          >
            <i className="fas fa-expand text-sm"></i>
          </button>
        </div>
      </div>
    </header>
  );
}
