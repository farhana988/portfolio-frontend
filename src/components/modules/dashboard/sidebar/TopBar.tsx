import { SidebarProps } from "@/data/dashboardData";
import { Menu } from "lucide-react";

const TopBar = ({ setSidebarOpen }: SidebarProps) => {
  return (
    <header className="flex items-center gap-2 px-4 py-3  shadow-md lg:hidden">
      <button
        onClick={() => setSidebarOpen(true)}
        className="focus:outline-none"
        aria-label="Open sidebar"
      >
        <Menu className="h-6 w-6" />
      </button>
      <h1 className="text-lg font-semibold">Dashboard</h1>
    </header>
  );
};

export default TopBar;
