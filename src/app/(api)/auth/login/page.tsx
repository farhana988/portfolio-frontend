import Link from "next/link";
import LoginForm from "@/components/forms/LoginForm";

const LoginPage = () => {
  return (
    <main className="min-h-screen flex items-center justify-center p-4">
      <div
        className="w-full max-w-md lg:max-w-lg xl:max-w-xl bg-white/80 backdrop-blur-sm
       rounded-2xl shadow-xl p-8 space-y-8"
      >
        {/* Back to Home Button */}
        <div className="text-left">
          <Link
            href="/"
            className="text-sm  hover:underline hover:underline-offset-4 inline-flex
             items-center gap-1"
          >
            ← Back to Home
          </Link>
        </div>

        {/* Heading */}
        <div className="text-center space-y-2 mb-10 lg:mb-20">
          <h1 className="text-3xl font-bold">Welcome Back</h1>
          <p className="text-sm text-muted-foreground">
            Please log in to your account
          </p>
        </div>

        <LoginForm />
      </div>
    </main>
  );
};

export default LoginPage;
