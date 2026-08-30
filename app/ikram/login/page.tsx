import type { Metadata } from "next";
import Image from "next/image";
import LoginForm from "@/components/ikram/LoginForm";

export const metadata: Metadata = {
  title: "Sign In",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-background px-6 py-16 sm:min-h-[calc(100vh-5rem)]">
      <div className="w-full max-w-sm">
        <div className="flex flex-col items-center text-center">
          <Image src="/lomis-logo-mark.png" alt="Locus Cloud" width={40} height={40} />
          <h1 className="mt-4 font-display text-xl font-semibold text-navy">
            Dashboard Sign In
          </h1>
          <p className="mt-1 text-sm text-muted">Restricted access.</p>
        </div>

        <div className="clip-corner mt-8 border border-border bg-surface p-8">
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
