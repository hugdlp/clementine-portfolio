// Contenu géré depuis le back-office (/keystatic) : content/socials.json
import { socials } from "@/lib/content";

export const FooterData = socials.map((s) => ({
  label: s.label,
  image: s.icon,
  link: s.url,
}));
