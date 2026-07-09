import Link from "next/link";
import { ArrowRight, Focus, Users, LayoutDashboard } from "lucide-react";
import Button from "./components/Button";
import HeroBoardPreview from "./components/HeroBoardPreview";

export default function Home() {
  return (
    <>
      <TopNavBar />
      <main className="mx-auto max-w-container-max px-margin-mobile md:px-margin-desktop">
        <Hero />
        <FeatureHighlights />
        <HowItWorks />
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
    <section className="grid gap-10 py-24 lg:grid-cols-[1.1fr_0.9fr] lg:items-stretch">
      <div className="flex max-w-2xl flex-col">
        <div className="inline-flex w-fit rounded-full border border-primary/10 bg-primary-container/10 px-4 py-2 text-sm font-semibold text-primary shadow-sm shadow-primary/10">
          Focus-first collaboration for teams
        </div>

        <h1 className="mt-8 max-w-xl text-4xl font-semibold tracking-tight text-on-background sm:text-5xl lg:text-6xl">
          One shared board that keeps your team focused and in sync.
        </h1>

        <p className="mt-6 max-w-xl text-base leading-8 text-on-surface-variant sm:text-lg">
          Mirafoc turns async communication into a single live canvas, so every idea lands in the same place and every sprint stays quiet.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
          <Button variant="solid" className="min-w-[190px] px-8 py-4 text-lg">
            Start focus session
            <ArrowRight size={20} />
          </Button>
          <Link href="/dashboard" className="inline-flex items-center justify-center rounded-full border border-outline-variant px-8 py-4 text-lg font-semibold text-on-surface-variant transition-colors hover:border-primary hover:text-primary">
            Explore the board
          </Link>
        </div>

        <div className="mt-12 grid flex-1 content-end gap-4 sm:grid-cols-3">
          <div className="rounded-3xl bg-surface p-5 shadow-sm">
            <p className="text-sm font-semibold text-primary">Live status</p>
            <p className="mt-3 text-sm leading-6 text-on-surface-variant">Every collaborator sees the same board at the same time.</p>
          </div>
          <div className="rounded-3xl bg-surface p-5 shadow-sm">
            <p className="text-sm font-semibold text-primary">Drag and edit</p>
            <p className="mt-3 text-sm leading-6 text-on-surface-variant">Move cards, update notes, and stay in flow without opening another tab.</p>
          </div>
          <div className="rounded-3xl bg-surface p-5 shadow-sm">
            <p className="text-sm font-semibold text-primary">Focused mode</p>
            <p className="mt-3 text-sm leading-6 text-on-surface-variant">Mute distractions and keep attention on the task that matters now.</p>
          </div>
        </div>
      </div>

      <div className="h-full">
        <HeroBoardPreview />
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
    <section className="grid gap-6 pb-24 lg:grid-cols-3">
      {features.map((feature) => (
        <article
          key={feature.title}
          className="rounded-[1.75rem] border border-surface-container-lowest bg-surface p-8 shadow-soft transition-transform duration-300 hover:-translate-y-1"
        >
          <div
            className={`mb-6 inline-flex h-16 w-16 items-center justify-center rounded-3xl ${feature.iconBg} ${feature.iconColor}`}
          >
            {feature.icon}
          </div>
          <h3 className="text-xl font-semibold text-on-background">{feature.title}</h3>
          <p className="mt-4 text-sm leading-7 text-on-surface-variant">{feature.description}</p>
        </article>
      ))}
    </section>
  );
}

function HowItWorks() {
  const steps = [
    {
      label: "Launch your board",
      description: "Create a shared canvas, add the sprint focus, and invite the people who need to stay aligned.",
    },
    {
      label: "Move ideas into focus",
      description: "Drag cards, mark progress, and keep the team on the same board without switching tabs.",
    },
    {
      label: "Stay quiet in deep work",
      description: "Use focus mode to mute noise, keep attention on one goal, and keep every update live.",
    },
  ];

  return (
    <section className="pb-32">
      <div className="flex flex-col gap-4">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary">How it works</p>
        <h2 className="max-w-3xl text-3xl font-semibold tracking-tight text-on-background sm:text-4xl">
          The experience is a real shared board, not a task list in disguise.
        </h2>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {steps.map((step, index) => (
          <div
            key={step.label}
            className="rounded-[1.75rem] border border-surface-container-lowest bg-surface p-8 shadow-soft"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-primary/10 text-primary text-lg font-bold">
              {index + 1}
            </div>
            <h3 className="mt-6 text-xl font-semibold text-on-background">{step.label}</h3>
            <p className="mt-4 text-sm leading-7 text-on-surface-variant">{step.description}</p>
          </div>
        ))}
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