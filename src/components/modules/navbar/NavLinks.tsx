import Link from "next/link";

const navItems = [
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/dashboard", label: "Dashboard" },
];

const NavLinks = ({ isMobile = false }: { isMobile?: boolean }) => {
  return (
    <ul
      className={`${
        isMobile
          ? "flex flex-col space-y-4 mt-4 items-start"
          : "flex space-x-8 items-center"
      }`}
    >
      {navItems.map(({ href, label }) => (
        <li key={href}>
          <Link
            href={href}
            className="text-sm font-semibold uppercase transition-colors duration-200"
          >
            {label}
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default NavLinks;
