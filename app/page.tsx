import Link from "next/link";
import { ArrowRight, Focus, Users, LayoutDashboard } from "lucide-react";
import Button from "./components/Button";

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

        <div className="flex items-center gap-4">
          <Link
            href="/login"
            className="hidden md:inline-flex items-center justify-center font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors duration-200"
          >
            Log In
          </Link>
          <Link
            href="/sign-up"
            className="inline-flex items-center justify-center bg-primary text-on-primary rounded-full px-6 py-2.5 font-label-md text-label-md shadow-sm hover:-translate-y-0.5 hover:shadow-cta transition-all duration-200 active:scale-95"
          >
            Sign Up
          </Link>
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
        <Button variant="pill" className="px-8 py-4 text-lg shadow-cta">
          Get Started for Free
          <ArrowRight size={20} />
        </Button>
        <Button variant="ghost" className="px-8 py-4 text-lg">
          See a Live Demo
        </Button>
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
      <div className="relative w-full aspect-video rounded-[2rem] shadow-soft-lg overflow-hidden border-4 border-surface-container-lowest bg-surface-container-lowest">
        {/* Fake browser chrome */}
        <div className="flex items-center gap-4 h-12 px-6 border-b border-surface-container bg-surface-container-lowest">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-error/40" />
            <div className="w-3 h-3 rounded-full bg-secondary-container" />
            <div className="w-3 h-3 rounded-full bg-primary-container" />
          </div>
          <div className="flex-1 flex justify-center">
            <div className="px-4 py-1 rounded-full bg-surface-container-low text-label-sm font-label-sm text-on-surface-variant">
              app.mirafoc.com/board/deep-work
            </div>
          </div>
        </div>

        {/* Board canvas */}
        <div className="relative w-full h-[calc(100%-3rem)] bg-gradient-zen overflow-hidden">
          {/* Dot grid backdrop */}
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                "radial-gradient(circle, #4b53bb33 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />

          {/* Mini toolbar */}
          <div className="absolute top-6 left-1/2 -translate-x-1/2 flex items-center gap-1 bg-surface-container-lowest rounded-full shadow-soft px-2 py-2">
            {[Focus, Users, LayoutDashboard].map((Icon, i) => (
              <div
                key={i}
                className={`w-9 h-9 rounded-full flex items-center justify-center ${i === 0
                    ? "bg-primary text-on-primary"
                    : "text-on-surface-variant"
                  }`}
              >
                <Icon size={18} />
              </div>
            ))}
          </div>

          {/* Sticky notes */}
          <div className="absolute left-[8%] top-[28%] w-40 rounded-2xl bg-secondary-container/60 shadow-soft p-4 -rotate-3">
            <p className="font-label-md text-label-md text-on-secondary-container">
              Ship the onboarding flow
            </p>
          </div>

          <div className="absolute left-[32%] top-[52%] w-44 rounded-2xl bg-primary-container/50 shadow-soft p-4 rotate-2">
            <p className="font-label-md text-label-md text-on-primary-container">
              Deep focus: 25 min
            </p>
          </div>

          <div className="absolute right-[10%] top-[22%] w-40 rounded-2xl bg-surface-container-lowest shadow-soft p-4 -rotate-2 border-t border-surface-container">
            <p className="font-label-md text-label-md text-on-background">
              Sync with design
            </p>
          </div>

          {/* Central focus card */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-64 rounded-3xl bg-surface-container-lowest shadow-soft-lg p-6 flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-2xl bg-primary-container/20 flex items-center justify-center text-primary mb-3">
              <Focus size={24} />
            </div>
            <p className="font-headline-md text-headline-md text-on-background mb-1">
              23:41
            </p>
            <p className="font-label-sm text-label-sm text-on-surface-variant">
              DEEP FOCUS ACTIVE
            </p>
          </div>

          {/* Avatars (multiplayer presence) */}
          <div className="absolute bottom-6 right-6 flex -space-x-2">
            {["#8b93ff", "#aeb3fe", "#a09c94"].map((color, i) => (
              <div
                key={i}
                className="w-8 h-8 rounded-full border-2 border-surface-container-lowest"
                style={{ backgroundColor: color }}
              />
            ))}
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