import Link from "next/link";

const LoginButton = () => (
  <Link href="/login">
    <button
      className="border-2  font-medium px-4 py-2 rounded-md 
    transition-all duration-200 shadow-sm hover:shadow-md"
    >
      Login
    </button>
  </Link>
);

export default LoginButton;
