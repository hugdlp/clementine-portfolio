"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

// Masque la navigation / le pied de page du site sur le back-office.
export function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (pathname?.startsWith("/keystatic")) return null;
  return <>{children}</>;
}
