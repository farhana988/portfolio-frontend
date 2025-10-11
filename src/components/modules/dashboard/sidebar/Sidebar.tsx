"use client";

import { X } from "lucide-react";
import DashboardLinks from "./DashboardLinks";
import { dashboardNavLinks, SidebarProps } from "@/data/dashboardData";

import { useLogout } from "@/hooks/useLogout";

const Sidebar = ({ sidebarOpen, setSidebarOpen }: SidebarProps) => {
  const { logout } = useLogout();
  return (
    <>
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-opacity-50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed z-50 lg:static top-0 left-0 min-h-full w-64 xl:w-72 bg-gradient-to-b
        from-zinc-900 via-zinc-700 to-zinc-500 text-white shadow-lg transform transition-transform duration-300 ease-in-out
        ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Mobile Sidebar Top */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-700 lg:hidden">
          <h1 className="text-lg font-semibold">Dashboard</h1>
          <button
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
            className="text-white"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex flex-col gap-2 px-4 py-6">
          <h2 className="mb-4 text-xl font-semibold tracking-wide hidden lg:block">
            Dashboard
          </h2>

          {dashboardNavLinks.map((link) => (
            <DashboardLinks
              key={link.href}
              href={link.href}
              icon={link.icon}
              label={link.label}
            />
          ))}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-gray-700">
          <button
            onClick={logout}
            className="flex items-center gap-2 w-full px-3 py-2 text-sm font-medium rounded-md hover:bg-red-600 hover:text-white transition-colors text-red-400"
          >
            Logout
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
