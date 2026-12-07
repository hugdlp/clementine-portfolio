// Contenu éditable via le back-office Keystatic (/keystatic).
// Les fichiers JSON de content/ sont lus au build : chaque modification
// enregistrée depuis l'admin déclenche un nouveau déploiement.
//
// Tout est normalisé ici : un champ vide, absent ou mal rempli depuis l'admin
// ne doit JAMAIS casser le build ni afficher un bloc vide.
import profileJson from "@/content/profile.json";
import projectsJson from "@/content/projects.json";
import obsessionsJson from "@/content/obsessions.json";
import socialsJson from "@/content/socials.json";
import siteJson from "@/content/site.json";

export interface Profile {
  name: string;
  role: string;
  heroText: string;
  aboutTitle: string;
  aboutParagraphs: string[];
  openToWork: boolean;
  openToWorkText: string;
  skills: string[];
  cvUrl: string;
  cvFile: string;
  cvPreview: string;
  email: string;
  phone: string;
  location: string;
  linkedinUrl: string;
  linkedinLabel: string;
}

export interface ProjectSectionData {
  title: string;
  kind: string;
  text: string;
  videoUrl: string;
  images: string[];
  links: string[];
  files: string[];
}

export interface ProjectDetails {
  slug: string;
  published: boolean;
  title: string;
  cardDescription: string;
  cardImage: string;
  subtitle: string;
  heroMedia: string;
  videoUrl: string;
  role: string;
  teamSize: string;
  duration: string;
  platform: string;
  status: string;
  tools: string[];
  playLinks: { label: string; url: string }[];
  contributions: string[];
  description: string;
  challenge: string;
  outcome: string;
  learnings: string;
  sections: ProjectSectionData[];
}

export interface Obsession {
  title: string;
  category: string;
  description: string;
  image: string;
}

export interface Social {
  label: string;
  url: string;
  icon: string;
}

export interface SiteTexts {
  seoTitle: string;
  seoDescription: string;
  projectsTitle: string;
  projectsIntro: string;
  aboutSectionTitle: string;
  obsessionsTitle: string;
  ctaTitle: string;
  ctaText: string;
  ctaButton: string;
  contactTitle: string;
  contactIntro: string;
  contactFormTitle: string;
  contactInfoTitle: string;
  contactInfoText: string;
}

/* ---------- helpers de normalisation ---------- */

type Raw = Record<string, unknown>;
const obj = (v: unknown): Raw =>
  v && typeof v === "object" && !Array.isArray(v) ? (v as Raw) : {};
const str = (v: unknown, fallback = ""): string =>
  typeof v === "string" ? v.trim() || fallback : fallback;
const bool = (v: unknown, fallback: boolean): boolean =>
  typeof v === "boolean" ? v : fallback;
const list = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);
const strings = (v: unknown): string[] =>
  list(v)
    .map((x) => str(x))
    .filter(Boolean);

/** Transforme un titre en adresse valide : "Mon Super Jeu !" -> "mon-super-jeu" */
export function slugify(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Fichier envoyé depuis l'admin -> URL versionnée (voir next.config.ts). */
const CONTENT_VERSION = process.env.NEXT_PUBLIC_CONTENT_VERSION ?? "";
const asset = (v: unknown): string => {
  const url = str(v);
  if (!url.startsWith("/content/") || !CONTENT_VERSION) return url;
  return `${url}${url.includes("?") ? "&" : "?"}v=${CONTENT_VERSION}`;
};
const assets = (v: unknown): string[] => strings(v).map(asset);

/** Chemin sans ?v=… (pour lire l'extension d'un fichier). */
export const stripQuery = (url: string) => url.split(/[?#]/)[0];

/* ---------- profil ---------- */

const p = obj(profileJson);
export const profile: Profile = {
  name: str(p.name, "Clémentine Budon"),
  role: str(p.role, "Game Designer"),
  heroText: str(p.heroText),
  aboutTitle: str(p.aboutTitle, str(p.role, "Game Designer")),
  aboutParagraphs: strings(p.aboutParagraphs),
  openToWork: bool(p.openToWork, false),
  openToWorkText: str(p.openToWorkText, "I am currently open to work."),
  skills: strings(p.skills),
  cvUrl: str(p.cvUrl),
  cvFile: asset(p.cvFile),
  cvPreview: asset(p.cvPreview),
  email: str(p.email),
  phone: str(p.phone),
  location: str(p.location),
  linkedinUrl: str(p.linkedinUrl),
  linkedinLabel: str(p.linkedinLabel),
};

/* ---------- projets ---------- */

const usedSlugs = new Set<string>();
/** Garantit une adresse unique (deux projets ne peuvent pas avoir la même page). */
function uniqueSlug(raw: string, title: string, index: number): string {
  const base = slugify(raw) || slugify(title) || `project-${index + 1}`;
  let slug = base;
  for (let n = 2; usedSlugs.has(slug); n++) slug = `${base}-${n}`;
  usedSlugs.add(slug);
  return slug;
}

export const allProjects: ProjectDetails[] = list(obj(projectsJson).items).map(
  (item, index) => {
    const r = obj(item);
    const title = str(r.title, `Project ${index + 1}`);
    return {
      slug: uniqueSlug(str(r.slug), title, index),
      published: bool(r.published, true),
      title,
      cardDescription: str(r.cardDescription),
      cardImage: asset(r.cardImage),
      subtitle: str(r.subtitle),
      heroMedia: asset(r.heroMedia),
      videoUrl: str(r.videoUrl),
      role: str(r.role),
      teamSize: str(r.teamSize),
      duration: str(r.duration),
      platform: str(r.platform),
      status: str(r.status),
      tools: strings(r.tools),
      playLinks: list(r.playLinks)
        .map((l) => ({ label: str(obj(l).label), url: str(obj(l).url) }))
        .filter((l) => l.url)
        .map((l) => ({ ...l, label: l.label || linkLabel(l.url) })),
      contributions: strings(r.contributions),
      description: str(r.description),
      challenge: str(r.challenge),
      outcome: str(r.outcome),
      learnings: str(r.learnings),
      sections: list(r.sections)
        .map((s) => {
          const sec = obj(s);
          return {
            title: str(sec.title),
            kind: str(sec.kind),
            text: str(sec.text),
            videoUrl: str(sec.videoUrl),
            images: assets(sec.images),
            links: strings(sec.links),
            files: assets(sec.files),
          };
        })
        // une section totalement vide n'est pas affichée
        .filter(
          (s) =>
            s.title ||
            s.text ||
            s.videoUrl ||
            s.images.length ||
            s.links.length ||
            s.files.length,
        ),
    };
  },
);

/** Projets visibles sur le site (la case « Publié » est cochée). */
export const projects = allProjects.filter((pr) => pr.published);

/* ---------- obsessions / réseaux ---------- */

export const obsessions: Obsession[] = list(obj(obsessionsJson).items)
  .map((o) => {
    const r = obj(o);
    return {
      title: str(r.title),
      category: str(r.category),
      description: str(r.description),
      image: asset(r.image),
    };
  })
  .filter((o) => o.title || o.image);

export const socials: Social[] = list(obj(socialsJson).items)
  .map((s) => {
    const r = obj(s);
    return { label: str(r.label), url: str(r.url), icon: asset(r.icon) };
  })
  .filter((s) => s.icon && safeHref(s.url));

/* ---------- textes des sections ---------- */

const t = obj(siteJson);
export const site: SiteTexts = {
  seoTitle: str(t.seoTitle, `${profile.name} – ${profile.role}`),
  seoDescription: str(
    t.seoDescription,
    `${profile.role} portfolio of ${profile.name}.`,
  ),
  projectsTitle: str(t.projectsTitle, "My Projects"),
  projectsIntro: str(t.projectsIntro),
  aboutSectionTitle: str(t.aboutSectionTitle, "About Me"),
  obsessionsTitle: str(t.obsessionsTitle, "My Current Obsessions"),
  ctaTitle: str(t.ctaTitle, "Ready to Level Up?"),
  ctaText: str(t.ctaText),
  ctaButton: str(t.ctaButton, "Get in Touch"),
  contactTitle: str(t.contactTitle, "Get in Touch"),
  contactIntro: str(t.contactIntro),
  contactFormTitle: str(t.contactFormTitle, "Send a Message"),
  contactInfoTitle: str(t.contactInfoTitle, "Contact Information"),
  contactInfoText: str(t.contactInfoText),
};

/* ---------- utilitaires d'affichage ---------- */

/** N'autorise que les liens http(s), mailto:, tel: et les chemins du site. */
export function safeHref(href: string | null | undefined): string | undefined {
  if (!href) return undefined;
  const value = href.trim();
  if (/^(https?:\/\/|mailto:|tel:|\/(?!\/))/i.test(value)) return value;
  return undefined;
}

/** Numéro affiché -> lien tel: (garde chiffres et +). */
export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

/** "Runner – First Person, Competitive" -> ["Runner", "First Person", "Competitive"] */
export function splitTags(value: string | undefined): string[] {
  return (value ?? "")
    .split(/\s*[–—,|/•]\s*|\s+-\s+/)
    .map((tag) => tag.trim())
    .filter(Boolean);
}

/** Libellé lisible pour un lien externe (Figma, Steam, itch.io…). */
export function linkLabel(url: string): string {
  try {
    const host = new URL(url).hostname.replace(/^www\./, "");
    const known: Record<string, string> = {
      "figma.com": "Open in Figma",
      "store.steampowered.com": "View on Steam",
      "itch.io": "Play on itch.io",
      "youtube.com": "Watch on YouTube",
      "youtu.be": "Watch on YouTube",
      "vimeo.com": "Watch on Vimeo",
      "drive.google.com": "Open on Google Drive",
      "docs.google.com": "Open the document",
      "miro.com": "Open in Miro",
      "github.com": "View on GitHub",
      "artstation.com": "View on ArtStation",
    };
    const match = Object.keys(known).find(
      (k) => host === k || host.endsWith("." + k),
    );
    return match ? known[match] : `Open ${host}`;
  } catch {
    return "Open link";
  }
}

/** "/content/.../0.pdf" -> "Download PDF" */
export function fileLabel(path: string): string {
  const ext = stripQuery(path).split(".").pop()?.toUpperCase();
  return ext && ext.length <= 4 ? `Download ${ext}` : "Download file";
}

/**
 * Lien YouTube / Vimeo (toutes formes courantes) -> URL d'intégration.
 * Renvoie undefined si le lien n'est pas reconnu (on affiche alors un bouton).
 */
export function videoEmbedUrl(url: string): string | undefined {
  if (!url) return undefined;
  try {
    const u = new URL(url);
    const host = u.hostname.replace(/^(www|m)\./, "");
    let id: string | null = null;
    if (host === "youtu.be") id = u.pathname.slice(1).split("/")[0];
    else if (host.endsWith("youtube.com") || host === "youtube-nocookie.com") {
      id =
        u.searchParams.get("v") ??
        u.pathname.match(/^\/(?:embed|shorts|live)\/([^/?]+)/)?.[1] ??
        null;
    }
    if (id && /^[\w-]{6,}$/.test(id)) {
      return `https://www.youtube-nocookie.com/embed/${id}`;
    }
    if (host === "vimeo.com" || host === "player.vimeo.com") {
      const vid = u.pathname.match(/(\d{6,})/)?.[1];
      if (vid) return `https://player.vimeo.com/video/${vid}`;
    }
  } catch {
    /* lien invalide */
  }
  return undefined;
}

/** Retire la mise en forme (**gras**, [lien](url)) : pour les cartes et le SEO. */
export function plainText(text: string): string {
  return text
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\[([^\]]+)\]\([^)\s]+\)/g, "$1")
    .replace(/^\s*[-•*]\s+/gm, "")
    .replace(/\s+/g, " ")
    .trim();
}
