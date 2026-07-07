import Link from "next/link";
import { Sparkles } from "lucide-react";
import Button from "./Button";

interface EmptyStateProps {
  title: string;
  description: string;
  buttonText: string;
  buttonHref: string;
}

// mirafoc_dashboard/code.html asosida
// Bo'sh holat uchun umumiy komponent, yangi board yaratishni rag'batlantiradi.
export default function EmptyState({
  title,
  description,
  buttonText,
  buttonHref,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-6 rounded-3xl border border-surface-container-high bg-surface-container-lowest p-10 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-primary-container/15 text-primary">
        <Sparkles className="h-6 w-6" />
      </div>
      <div className="max-w-sm">
        <p className="font-label-md text-label-md text-on-surface">{title}</p>
        <p className="mt-3 font-label-sm text-label-sm text-outline">{description}</p>
      </div>
      <Link href={buttonHref} className="inline-flex">
        <Button variant="solid">{buttonText}</Button>
      </Link>
    </div>
  );
}
