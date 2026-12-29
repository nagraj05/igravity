import Link from "next/link";
import AuthField from "@/components/gravity-components/auth-field";

export default function AuthLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <div className="flex flex-col px-4 sm:px-8">
        <header className="flex h-16 items-center">
          <Link href="/" className="text-xl font-semibold tracking-tight">
            Gravity
          </Link>
        </header>
        <main className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-10">
          {children}
        </main>
      </div>
      <div className="relative hidden border-l lg:block">
        <AuthField />
      </div>
    </div>
  );
}
