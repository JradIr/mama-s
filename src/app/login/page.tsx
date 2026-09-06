import { headers } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Bebas_Neue, Source_Sans_3 } from "next/font/google";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { auth } from "@/lib/auth";
import { PRACTICE_NAME } from "@/lib/config";
import { LoginForm } from "./login-form";

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
});

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
});

export default async function LoginPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (session) {
    redirect("/dashboard");
  }

  return (
    <div className={`${sourceSans.className} flex min-h-svh flex-1 flex-col bg-[#faf8f5]`}>
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-4 py-12 sm:px-6 sm:py-16">
        <Card>
          <CardHeader className="items-center text-center">
            <h1
              className={`${bebasNeue.className} text-4xl tracking-wide text-stone-900 uppercase`}
            >
              Sign in
            </h1>
            <p className="text-sm text-stone-500">
              Private practice workspace for {PRACTICE_NAME}.
            </p>
          </CardHeader>
          <CardContent>
            <LoginForm />
          </CardContent>
        </Card>
      </main>
      <footer className="px-6 py-6 text-center">
        <Link href="/" className="text-xs text-stone-400 hover:text-stone-600">
          {PRACTICE_NAME}
        </Link>
      </footer>
    </div>
  );
}

