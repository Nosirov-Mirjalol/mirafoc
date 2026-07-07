import Link from "next/link";
import Avatar from "./Avatar";

interface NavbarProps {
  userName: string;
  userImage?: string;
}

const navLinks = [
  { label: "Boards", href: "/dashboard", active: true },
  { label: "Focus", href: "/dashboard/focus", active: false },
];

// mirafoc_dashboard/code.html asosida
// Dashboard sahifasida sticky navbar va oddiy nav linklarni ko'rsatadi.
export default function Navbar({ userName, userImage }: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-surface-container-low/80 bg-surface/80 backdrop-blur-xl shadow-soft">
      <div className="mx-auto flex w-full max-w-[1200px] items-center justify-between gap-4 px-4 py-4 md:px-8">
        <div className="flex items-center gap-3">
          <span className="font-headline-md text-headline-md font-bold text-primary">
            Mirafoc
          </span>
        </div>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={
                link.active
                  ? "font-bold text-primary border-b-2 border-primary pb-1"
                  : "text-on-surface-variant hover:text-primary"
              }
              aria-current={link.active ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div>
          <Avatar userName={userName} imageUrl={userImage} />
        </div>
      </div>
    </header>
  );
}
