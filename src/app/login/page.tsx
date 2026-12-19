import type { Metadata } from "next";
import { Background } from "@/components/shell/Background";
import { LoginForm } from "@/components/login/LoginForm";

export const metadata: Metadata = { title: "Unlock" };

export default function LoginPage() {
  return (
    <>
      <Background />
      <main className="flex min-h-dvh items-center justify-center p-4">
        <LoginForm />
      </main>
    </>
  );
}
