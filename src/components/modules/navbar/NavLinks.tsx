import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/project", label: "Project" },
];

const NavLinks = ({ isMobile = false }: { isMobile?: boolean }) => {
  const pathname = usePathname();

  return (
    <ul
      className={`${
        isMobile
          ? "flex flex-col space-y-4 mt-4 items-start"
          : "flex space-x-8 items-center"
      }`}
    >
      {navItems.map(({ href, label }) => {
        const isActive = pathname === href;

        return (
          <li key={href}>
            <Link
              href={href}
              className={`text-sm font-semibold uppercase transition-colors duration-200 ${
                isActive
                  ? "underline underline-offset-4 italic"
                  : "hover:underline hover:underline-offset-4"
              }`}
            >
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
};

export default NavLinks;
