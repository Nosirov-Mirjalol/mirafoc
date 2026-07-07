"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Mail, Lock, ArrowRight } from "lucide-react";
import Button from "../components/Button";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    if (!email || !password) {
      setError("Please enter both your email and password.");
      return;
    }

    setIsSubmitting(true);
    try {
      // Replace this block with your real auth call, e.g. Supabase:
      //
      // const { error } = await supabase.auth.signInWithPassword({ email, password });
      // if (error) throw error;
      //
      // For now this simulates a network request so the loading state is visible.
      await new Promise((resolve) => setTimeout(resolve, 800));

      // On success, redirect (e.g. router.push("/dashboard"))
      console.log("Logged in with", { email });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong. Try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center p-margin-mobile md:p-margin-desktop"
      style={{
        background: "linear-gradient(135deg, #e0e0ff 0%, #d3e4fe 100%)",
      }}
    >
      <div className="bg-surface-container-lowest rounded-xl shadow-soft w-full max-w-md p-stack-lg flex flex-col gap-stack-md border border-surface-container-low">
        <div className="text-center space-y-2">
          <h1 className="font-headline-lg text-headline-lg text-primary tracking-tight">
            Welcome back
          </h1>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Log in to your Mirafoc account.
          </p>
        </div>

        <form className="flex flex-col gap-stack-md" onSubmit={handleSubmit}>
          <div className="flex flex-col gap-2">
            <label
              className="font-label-md text-label-md text-on-surface-variant"
              htmlFor="email"
            >
              Email
            </label>
            <div className="relative">
              <Mail
                size={20}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-outline-variant pointer-events-none"
              />
              <input
                className="w-full bg-surface-bright border-2 border-transparent focus:border-primary focus:bg-surface-container-lowest rounded-lg pl-12 pr-4 py-3 font-body-md text-body-md text-on-surface placeholder:text-outline-variant outline-none transition-all shadow-sm"
                id="email"
                name="email"
                placeholder="you@example.com"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-center">
              <label
                className="font-label-md text-label-md text-on-surface-variant"
                htmlFor="password"
              >
                Password
              </label>
              <Link
                href="/forgot-password"
                className="font-label-sm text-label-sm text-primary hover:text-on-primary-container transition-colors"
              >
                Forgot password?
              </Link>
            </div>
            <div className="relative">
              <Lock
                size={20}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-outline-variant pointer-events-none"
              />
              <input
                className="w-full bg-surface-bright border-2 border-transparent focus:border-primary focus:bg-surface-container-lowest rounded-lg pl-12 pr-4 py-3 font-body-md text-body-md text-on-surface placeholder:text-outline-variant outline-none transition-all shadow-sm"
                id="password"
                name="password"
                placeholder="••••••••"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
              />
            </div>
          </div>

          {error && (
            <p className="font-label-sm text-label-sm text-error -mt-2">
              {error}
            </p>
          )}

          <Button
            type="submit"
            variant="solid"
            disabled={isSubmitting}
            className="w-full mt-2 py-4 disabled:opacity-60 disabled:pointer-events-none"
          >
            {isSubmitting ? "Logging in…" : "Log In"}
            {!isSubmitting && <ArrowRight size={18} />}
          </Button>
        </form>

        <div className="text-center mt-2">
          <p className="font-body-md text-body-md text-on-surface-variant">
            Don&apos;t have an account?{" "}
            <Link
              href="/sign-up"
              className="font-label-md text-label-md text-primary hover:text-on-primary-container hover:underline transition-all"
            >
              Sign Up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}