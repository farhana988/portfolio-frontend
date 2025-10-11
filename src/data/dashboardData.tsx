import { Dispatch, SetStateAction } from "react";
import { Home, PlusCircle, Folder } from "lucide-react";

export interface SidebarProps {
  sidebarOpen?: boolean;
  setSidebarOpen: Dispatch<SetStateAction<boolean>>;
}
export const dashboardNavLinks = [
  { href: "/", icon: Home, label: "Home" },
  { href: "/dashboard/create-blog", icon: PlusCircle, label: "Create Blog" },
  { href: "/dashboard/add-project", icon: Folder, label: "Add Project" },
];
