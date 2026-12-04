import type { ReactNode } from "react";

type GlassCardProps = {
  children: ReactNode;
  className?: string;
};

export default function GlassCard({
  children,
  className = "",
}: GlassCardProps) {
  return (
    <div
      className={`backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-8 shadow-2xl transition-all duration-300 hover:bg-white/10 ${className}`}
    >
      {children}
    </div>
  );
}
