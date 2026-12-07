import type { Metadata } from "next";
import { notFound } from "next/navigation";
import KeystaticApp from "./keystatic";
import { isKeystaticEnabled } from "@/lib/keystatic-access";

export const metadata: Metadata = {
  title: "Back-office",
  robots: { index: false, follow: false },
};

export default function KeystaticLayout() {
  if (!isKeystaticEnabled) notFound();
  return <KeystaticApp />;
}
