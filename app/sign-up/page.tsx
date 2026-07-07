"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import Button from "../components/Button";

export default function SignUpPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    if (!fullName || !email || !password) {
      setError("Please fill in every field.");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    setIsSubmitting(true);
    try {
      // Replace this block with your real auth call, e.g. Supabase:
      //
      // const { error } = await supabase.auth.signUp({
      //   email,
      //   password,
      //   options: { data: { full_name: fullName } },
      // });
      // if (error) throw error;
      //
      // For now this simulates a network request so the loading state is visible.
      await new Promise((resolve) => setTimeout(resolve, 800));

      // On success, redirect (e.g. router.push("/dashboard"))
      console.log("Signed up with", { fullName, email });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong. Try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-fixed to-surface-container-high flex items-center justify-center p-margin-mobile md:p-margin-desktop font-body-md text-body-md text-on-surface">
      <main className="w-full max-w-md bg-surface-container-lowest rounded-xl shadow-soft border border-primary-fixed-dim/30 p-8 flex flex-col gap-stack-md">
        <header className="text-center flex flex-col gap-2">
          <h1 className="font-headline-lg text-headline-lg text-primary">
            Mirafoc
          </h1>
          <p className="font-headline-md text-headline-md text-on-surface">
            Start focusing
          </p>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Breathe deep, work focused.
          </p>
        </header>

        <form className="flex flex-col gap-stack-sm w-full" onSubmit={handleSubmit}>
          <div className="flex flex-col gap-1">
            <label
              className="font-label-md text-label-md text-on-surface-variant"
              htmlFor="fullName"
            >
              Full Name
            </label>
            <input
              className="w-full bg-surface-container-low border border-transparent focus:border-primary focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary/20 rounded-lg px-4 py-3 font-body-md text-body-md text-on-surface transition-all duration-200 outline-none"
              id="fullName"
              name="fullName"
              placeholder="Jane Doe"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              autoComplete="name"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label
              className="font-label-md text-label-md text-on-surface-variant"
              htmlFor="email"
            >
              Email
            </label>
            <input
              className="w-full bg-surface-container-low border border-transparent focus:border-primary focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary/20 rounded-lg px-4 py-3 font-body-md text-body-md text-on-surface transition-all duration-200 outline-none"
              id="email"
              name="email"
              placeholder="jane@example.com"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label
              className="font-label-md text-label-md text-on-surface-variant"
              htmlFor="password"
            >
              Password
            </label>
            <input
              className="w-full bg-surface-container-low border border-transparent focus:border-primary focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary/20 rounded-lg px-4 py-3 font-body-md text-body-md text-on-surface transition-all duration-200 outline-none"
              id="password"
              name="password"
              placeholder="••••••••"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="new-password"
            />
          </div>

          {error && (
            <p className="font-label-sm text-label-sm text-error">{error}</p>
          )}

          <Button
            type="submit"
            variant="solid"
            disabled={isSubmitting}
            className="w-full mt-4 py-3 disabled:opacity-60 disabled:pointer-events-none"
          >
            {isSubmitting ? "Creating account…" : "Create Account"}
          </Button>
        </form>

        <footer className="text-center mt-2">
          <Link
            href="/login"
            className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors"
          >
            Already have an account? Log In
          </Link>
        </footer>
      </main>
    </div>
  );
}