import { Coffee } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

export function Brand({ compact = false, className }: { compact?: boolean; className?: string }) {
  return (
    <Link to="/" className={cn("inline-flex items-center gap-2.5", className)} aria-label="Coworks Coffee, ir al inicio">
      <span className="brand-mark"><Coffee size={compact ? 18 : 21} strokeWidth={2.4} /></span>
      <span className={cn("font-display font-extrabold tracking-[-0.055em]", compact ? "text-lg" : "text-xl")}>coworks<span className="text-primary">.</span>coffee</span>
    </Link>
  );
}
