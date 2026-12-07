import type { ReactNode } from "react";

/* Section Title */
export function SectionTitle({
  title,
  icon,
}: {
  title: string;
  icon?: ReactNode;
}) {
  return (
    <div className="flex items-center gap-3 mb-6">
      {icon && <div className="text-primary text-2xl">{icon}</div>}
      <h2 className="md:text-3xl text-xl font-bold text-primary">{title}</h2>
      <div className="flex-1 h-px bg-linear-to-r from-[#e4c46c] to-transparent" />
    </div>
  );
}
