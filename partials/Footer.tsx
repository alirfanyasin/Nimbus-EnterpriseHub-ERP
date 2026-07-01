import React from "react";

export default function Footer() {
  return (
    <footer className="mt-8 pt-6 border-t border-gray-200/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
      <p>© 2025 Nimbus Workspace. All rights reserved.</p>
      <div className="flex items-center gap-4">
        <a href="#" className="hover:text-gray-900 transition">
          Privacy
        </a>
        <a href="#" className="hover:text-gray-900 transition">
          Terms
        </a>
        <a href="#" className="hover:text-gray-900 transition">
          Support
        </a>
      </div>
    </footer>
  );
}
