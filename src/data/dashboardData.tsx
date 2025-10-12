import { Dispatch, SetStateAction } from "react";
import { Home, PlusCircle, FileText, FolderPlus, Folder } from "lucide-react";

export interface SidebarProps {
  sidebarOpen?: boolean;
  setSidebarOpen: Dispatch<SetStateAction<boolean>>;
}
export const dashboardNavLinks = [
  { href: "/", icon: Home, label: "Home" },
  { href: "/dashboard/create-blog", icon: PlusCircle, label: "Create Blog" },
  { href: "/dashboard/my-created-blogs", icon: FileText, label: "My Blogs" },
  { href: "/dashboard/add-project", icon: FolderPlus, label: "Add Project" },
  { href: "/dashboard/my-projects", icon: Folder, label: "My Projects" },
];
