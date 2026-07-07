import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { ChevronRight } from "lucide-react";
import { formatRelativeTime } from "@/lib/format-time";

export interface Board {
  id: string;
  title: string;
  updatedAt: string;
  colorVariant: "primary" | "secondary" | "tertiary";
}

interface BoardCardProps {
  title: string;
  updatedAt: string;
  icon: LucideIcon;
  href: string;
  colorVariant: Board["colorVariant"];
}

const badgeStyles: Record<Board["colorVariant"], string> = {
  primary: "bg-primary-container/20 text-primary",
  secondary: "bg-secondary-container/20 text-secondary",
  tertiary: "bg-tertiary-container/20 text-tertiary",
};

// mirafoc_dashboard/code.html asosida
// BoardCard shabloni board itemlarini listada card ko'rinishida render qiladi.
export default function BoardCard({
  title,
  updatedAt,
  icon: Icon,
  href,
  colorVariant,
}: BoardCardProps) {
  return (
    <Link
      href={href}
      className="group block rounded-3xl bg-surface p-5 transition-colors duration-200 hover:bg-surface-container-low"
    >
      <div className="flex items-center gap-4">
        <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${badgeStyles[colorVariant]}`}>
          <Icon className="h-5 w-5" />
        </div>

        <div className="min-w-0 flex-1">
          <p className="font-label-md text-label-md text-on-surface">{title}</p>
          <p className="mt-1 font-label-sm text-label-sm text-outline">
            Updated {formatRelativeTime(updatedAt)}
          </p>
        </div>

        <ChevronRight className="h-5 w-5 text-outline transition-colors duration-200 group-hover:text-primary" />
      </div>
    </Link>
  );
}
