// Cartes projets de l'accueil, générées depuis content/projects.json
import { plainText, projects, splitTags } from "@/lib/content";

export const ProjectsData = projects.map((p) => ({
  title: p.title,
  // la carte est un lien : pas de liens imbriqués, texte brut
  description: plainText(p.cardDescription),
  image: p.cardImage || p.heroMedia,
  // Image large (bannière) utilisée quand la carte est mise en vedette
  wideImage: p.heroMedia || p.cardImage,
  link: `/projects/${p.slug}`,
  role: plainText(p.role),
  tags: splitTags(p.subtitle).slice(0, 3),
}));
