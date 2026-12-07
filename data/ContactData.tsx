import type { LucideIcon } from "lucide-react";
import { Mail, MapPin, Phone, Linkedin } from "lucide-react";
import { profile, telHref } from "@/lib/content";

export interface ContactItem {
  icon: LucideIcon;
  label: string;
  value: string;
  href?: string | null;
}

// Contenu géré depuis le back-office (/keystatic) : content/profile.json
// Une ligne laissée vide dans l'admin n'est pas affichée.
const items: (ContactItem | false)[] = [
  !!profile.email && {
    icon: Mail,
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
  },
  !!profile.phone && {
    icon: Phone,
    label: "Phone",
    value: profile.phone,
    href: telHref(profile.phone),
  },
  !!profile.location && {
    icon: MapPin,
    label: "Location",
    value: profile.location,
  },
  !!profile.linkedinUrl && {
    icon: Linkedin,
    label: "LinkedIn",
    value: profile.linkedinLabel || "LinkedIn",
    href: profile.linkedinUrl,
  },
];

export const ContactData = items.filter((x): x is ContactItem => !!x);
