// URL publique du site (sans slash final). À définir dans NEXT_PUBLIC_SITE_URL chez l'hébergeur.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
).replace(/\/+$/, "");
