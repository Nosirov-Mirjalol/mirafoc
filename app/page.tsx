import Link from "next/link";
import { ArrowRight, Focus, Users, LayoutDashboard } from "lucide-react";

export default function Home() {
  return (
    <>
      <TopNavBar />
      <main className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop pt-24 pb-32">
        <Hero />
        <FeatureHighlights />
        <AppPreview />
      </main>
      <Footer />
    </>
  );
}

function TopNavBar() {
  return (
    <nav className="bg-surface/80 backdrop-blur-xl sticky top-0 z-50 w-full transition-all duration-300 shadow-soft">
      <div className="flex justify-between items-center max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop w-full h-20">
        <Link
          href="/"
          className="text-headline-md font-headline-md font-bold text-primary hover:-translate-y-0.5 transition-transform duration-200"
        >
          Mirafoc
        </Link>

        <ul className="hidden md:flex items-center gap-8">
          <li>
            <Link
              href="/dashboard"
              className="font-label-md text-label-md text-on-surface-variant hover:text-primary hover:-translate-y-0.5 transition-all duration-200"
            >
              Dashboard
            </Link>
          </li>
          <li>
            <Link
              href="/templates"
              className="font-label-md text-label-md text-on-surface-variant hover:text-primary hover:-translate-y-0.5 transition-all duration-200"
            >
              Templates
            </Link>
          </li>
        </ul>

        <div className="flex items-center gap-4">
          <button className="hidden md:block font-label-md text-label-md text-on-surface-variant hover:text-primary hover:-translate-y-0.5 transition-all duration-200">
            Log In
          </button>
          <button className="bg-primary text-on-primary px-6 py-2.5 rounded-full font-label-md text-label-md hover:-translate-y-0.5 transition-transform duration-200 shadow-sm">
            Sign Up
          </button>
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="flex flex-col items-center text-center mt-stack-lg mb-24 max-w-4xl mx-auto">
      <h1 className="font-display-lg text-display-lg text-on-background mb-stack-md leading-tight">
        A collaborative whiteboard that cures burnout with{" "}
        <span className="text-primary relative inline-block">
          Deep Focus
          <span className="absolute bottom-2 left-0 w-full h-3 bg-secondary-container/30 -z-10 rounded-full" />
        </span>
      </h1>

      <p className="font-body-lg text-body-lg text-on-surface-variant mb-stack-lg max-w-2xl">
        Stop multitasking and start focusing. Mirafoc helps teams find
        clarity in the chaos.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
        <button className="bg-primary text-on-primary px-8 py-4 rounded-full font-label-md text-label-md hover:-translate-y-0.5 transition-transform duration-200 shadow-cta text-lg flex items-center gap-2">
          Get Started for Free
          <ArrowRight size={20} />
        </button>
      </div>
    </section>
  );
}

type Feature = {
  icon: React.ReactNode;
  iconBg: string;
  iconColor: string;
  title: string;
  description: string;
};

const features: Feature[] = [
  {
    icon: <Focus size={32} />,
    iconBg: "bg-primary-container/20",
    iconColor: "text-primary",
    title: "Deep Focus Mode",
    description: "Spotlight your most important task.",
  },
  {
    icon: <Users size={32} />,
    iconBg: "bg-secondary-container/20",
    iconColor: "text-secondary",
    title: "Real-time Multiplayer Canvas",
    description: "Collaborate effortlessly without the noise.",
  },
  {
    icon: <LayoutDashboard size={32} />,
    iconBg: "bg-primary-container/20",
    iconColor: "text-primary",
    title: "Simple, distraction-free boards",
    description: "A clean slate for your best ideas.",
  },
];

function FeatureHighlights() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-gutter mt-stack-lg">
      {features.map((feature) => (
        <div
          key={feature.title}
          className="bg-surface rounded-3xl p-8 shadow-soft border-t border-surface-container-lowest hover:-translate-y-1 transition-all duration-300 flex flex-col h-full group"
        >
          <div
            className={`w-16 h-16 rounded-2xl ${feature.iconBg} flex items-center justify-center mb-6 ${feature.iconColor} group-hover:scale-110 transition-transform duration-300`}
          >
            {feature.icon}
          </div>
          <h3 className="font-headline-md text-headline-md text-on-background mb-4">
            {feature.title}
          </h3>
          <p className="font-body-md text-body-md text-on-surface-variant mt-auto">
            {feature.description}
          </p>
        </div>
      ))}
    </section>
  );
}

function AppPreview() {
  return (
    <section className="mt-32 w-full max-w-[1000px] mx-auto">
      <div className="relative w-full aspect-video rounded-[2rem] shadow-soft-lg overflow-hidden border-4 border-surface-container-lowest bg-surface">
        <div
          className="bg-cover bg-center w-full h-full"
          role="img"
          aria-label="A clean, minimalist UI preview of the Mirafoc whiteboard app in soft lavender and pale blue tones"
          style={{
            backgroundImage:
              "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCrmrbFAJCI4E8C4S0Rt5Xg8eP0VNQbg7XUhxWWpe5KToXNbCPNnZ27sZSXdKqtcDWUnL-TeSW0-Ap3aWSjqaYJQeRhb9yjaLYWhYErq7kqtXirwR7sWLwRWqE25tkoC0oDwtR49S8g3cKQTtL3EC1KRDyHAKdWFH8235vDue3lGC6UjOdBoy4UVnbZmMmL7ZNN2HA4WiQbY-yJYUEjj3ES8trBG2dERnd3HuSNhipDFu-wd3hp4qwbyt5wE79dn_5v1b_CkWgs2sb5')",
          }}
        />
        <div className="absolute top-6 left-6 right-6 flex justify-between items-center opacity-80 pointer-events-none">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-surface-container-high" />
            <div className="w-3 h-3 rounded-full bg-surface-container-high" />
            <div className="w-3 h-3 rounded-full bg-surface-container-high" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-surface w-full py-12 mt-auto">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop flex flex-col items-center gap-4">
        <Link
          href="/"
          className="text-headline-md font-headline-md text-primary hover:opacity-80 transition-opacity"
        >
          Mirafoc
        </Link>

        <ul className="flex flex-wrap justify-center gap-6 my-4">
          <li>
            <Link
              href="/privacy"
              className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary hover:underline decoration-primary/30 transition-all duration-200"
            >
              Privacy Policy
            </Link>
          </li>
          <li>
            <Link
              href="/terms"
              className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary hover:underline decoration-primary/30 transition-all duration-200"
            >
              Terms of Service
            </Link>
          </li>
          <li>
            <Link
              href="/support"
              className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary hover:underline decoration-primary/30 transition-all duration-200"
            >
              Contact Support
            </Link>
          </li>
        </ul>

        <p className="font-body-md text-body-md text-secondary text-sm text-center">
          © 2026 Mirafoc. Breathe deep, work focused.
        </p>
      </div>
    </footer>
  );
} 