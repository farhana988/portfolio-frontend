import Link from "next/link";
import { LucideIcon } from "lucide-react";

const DashboardLinks = ({
  href,
  icon: Icon,
  label,
}: {
  href: string;
  icon: LucideIcon;
  label: string;
}) => {
  return (
    <Link
      href={href}
      className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-gray-700 hover:text-white"
    >
      <Icon className="h-5 w-5" />
      {label}
    </Link>
  );
};

export default DashboardLinks;
