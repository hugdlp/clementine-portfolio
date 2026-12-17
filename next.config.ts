import type { NextConfig } from "next";
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const isDev = process.env.NODE_ENV !== "production";

/**
 * Empreinte du contenu (JSON + images/PDF envoyés depuis l'admin).
 * Keystatic nomme les fichiers selon leur position (items/0/…) : si Clémentine
 * réordonne ses projets, une même adresse change de contenu. En ajoutant
 * ?v=<empreinte> aux URLs, aucun cache (Vercel, navigateur) ne peut resservir
 * une ancienne image après une modification.
 */
function contentVersion(): string {
  const hash = createHash("sha1");
  const walk = (dir: string) => {
    if (!fs.existsSync(dir)) return;
    for (const entry of fs
      .readdirSync(dir, { withFileTypes: true })
      .sort((a, b) => a.name.localeCompare(b.name))) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else {
        hash.update(full);
        hash.update(fs.readFileSync(full));
      }
    }
  };
  walk(path.join(process.cwd(), "content"));
  walk(path.join(process.cwd(), "public", "content"));
  return hash.digest("hex").slice(0, 10);
}

// Content-Security-Policy : n'autorise que le site lui-même + Formspree pour le formulaire.
// 'unsafe-inline' reste nécessaire pour les scripts d'hydratation de Next et les styles de framer-motion.
const buildCsp = ({ admin }: { admin: boolean }) =>
  [
    "default-src 'self'",
    `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
    `style-src 'self' 'unsafe-inline'${admin ? " https://fonts.googleapis.com" : ""}`,
    // Back-office : avatars GitHub + aperçus d'images uploadées
    `img-src 'self' data: blob:${admin ? " https://avatars.githubusercontent.com https://raw.githubusercontent.com" : ""}`,
    // Vidéos intégrées (YouTube sans cookies, Vimeo) + aperçu PDF du site
    "frame-src 'self' https://www.youtube-nocookie.com https://player.vimeo.com",
    `font-src 'self' data:${admin ? " https://fonts.gstatic.com" : ""}`,
    `connect-src 'self' https://formspree.io${admin ? " https://api.github.com https://raw.githubusercontent.com" : ""}${isDev ? " ws:" : ""}`,
    `form-action 'self' https://formspree.io${admin ? " https://github.com" : ""}`,
    "frame-ancestors 'self'", // aperçu PDF intégré sur les pages projets
    "base-uri 'self'",
    "object-src 'none'",
    ...(isDev ? [] : ["upgrade-insecure-requests"]),
  ].join("; ");

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains",
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // En mode GitHub, Keystatic redirige localhost vers 127.0.0.1 (dev uniquement)
  allowedDevOrigins: ["127.0.0.1"],
  env: {
    NEXT_PUBLIC_CONTENT_VERSION: isDev ? "dev" : contentVersion(),
  },
  images: {
    localPatterns: [
      // images du back-office : ?v=<empreinte> autorisé
      { pathname: "/content/**" },
      // le reste du site : sans paramètre
      { pathname: "/**", search: "" },
    ],
  },
  async headers() {
    return [
      {
        source: "/((?!keystatic|api/keystatic).*)",
        headers: [
          { key: "Content-Security-Policy", value: buildCsp({ admin: false }) },
          ...securityHeaders,
        ],
      },
      {
        source: "/(keystatic|api/keystatic)/:path*",
        headers: [
          { key: "Content-Security-Policy", value: buildCsp({ admin: true }) },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          ...securityHeaders,
        ],
      },
      {
        source: "/keystatic",
        headers: [
          { key: "Content-Security-Policy", value: buildCsp({ admin: true }) },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          ...securityHeaders,
        ],
      },
    ];
  },
};

export default nextConfig;
